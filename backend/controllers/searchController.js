import axios from "axios";
import MedicineSearchIndex from "../models/MedicineSearchIndex.js";
import Pharmacy from "../models/Pharmacy.js";
import Inventory from "../models/Inventory.js";
import medicine from "../models/medicine.js";
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

export const searchPharmacies = async (req, res) => {
  try {
    const { medicine, latitude, longitude } = req.body;
    if (!medicine || !latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: "Medicine and location required"
      });
    }

    const normalized = medicine
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");
    
    // STEP 1: find medicine
    const medicineDoc = await MedicineSearchIndex.find({
      normalizedName: { $regex: "^" + normalized, $options: "i" }
    }).limit(20);
    if (!medicineDoc) {
      return res.status(404).json({
        success: false,
        message: "Medicine not found"
      });
    }

    // STEP 2: geo filter pharmacies
    const nearbyPharmacies = await Pharmacy.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [longitude, latitude]
          },
          $maxDistance: 5000
        }
      }
    }).limit(30);
    if (!nearbyPharmacies.length) {
      return res.json({
        success: false,
        data: []
      });
    }
    const pharmacyIds = nearbyPharmacies.map(p => p._id);

    // STEP 3: medicine availability
    const medicineId = [...new Set(medicineDoc.map(doc => doc.medicineId.toString()))];
    const inventory = await Inventory.find({
      medicineId,
      pharmacyId: { $in: pharmacyIds },
      stock: { $gt: 0 }
    })
    .populate("pharmacyId")
    .limit(20);

    if (!inventory.length) {
      return res.json({
        success: true,
        data: []
      });
    }

    // STEP 4: take top 20 & remove duplicate pharmacies
    const pharmacyMap = new Map();

    for (const item of inventory) {
      const pid = item.pharmacyId._id.toString();

      if (!pharmacyMap.has(pid)) {
        pharmacyMap.set(pid, item);
      }
    }

    const candidates = Array.from(pharmacyMap.values()).slice(0, 20);

    // STEP 5: Google routing
    if (candidates.length === 0) {
      return res.json({
        success: true,
        data: []
      });
    }
    const destinations = candidates
      .map(i => {
        const coords = i.pharmacyId.location.coordinates;
        return `${coords[1]},${coords[0]}`;
      })
      .join("|");
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/distancematrix/json",
      {
        params: {
          origins: `${latitude},${longitude}`,
          destinations,
          key: GOOGLE_API_KEY
        }
      }
    );
    if (
      !response.data.rows ||
      response.data.rows.length === 0 ||
      !response.data.rows[0].elements
    ) {
      console.error("Distance Matrix Error:", response.data);

      return res.status(500).json({
        success: false,
        message: "Distance API failed"
      });
    }

    const elements = response.data.rows[0].elements;

    const results = candidates.map((item, index) => ({
      pharmacyId: item.pharmacyId._id,
      name: item.pharmacyId.name,
      price: item.price,
      stock: item.stock,
      rating: item.pharmacyId.rating,
      location: item.pharmacyId.location,
      available: item.stock > 0,
      distance: elements[index]?.distance?.text,
      duration: elements[index]?.duration?.text,
      durationValue: elements[index]?.duration?.value
    }));

    // STEP 6: sort by travel time
    results.sort((a, b) => a.durationValue - b.durationValue);

    res.json({
      success: true,
      medicine: medicine,
      count: results.length,
      data: results
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Search failed",
      error: error.message
    });
  }
};

export const medicineSuggestions = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) {
      return res.json([]);
    }

    const suggestions = await medicine.find({
      normalizedName: { $regex: "^" + q.toLowerCase(), $options: "i" }
    })
      .limit(10)
      .select("normalizedName");
    const result = suggestions.map(m => m.normalizedName);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Suggestion fetch failed"
    });
  }
};

export const searchMultipleMedicines = async (req, res) => {
  try {
    const { medicines, latitude, longitude } = req.body;

    if (!medicines || medicines.length === 0 || !latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: "Medicines and location required"
      });
    }

    // STEP 1: normalize medicine names
    const normalizedMedicines = medicines.map(m =>
      m.toLowerCase().trim().replace(/\s+/g, " ")
    );

    // STEP 2: find medicineIds
    const medicineDocs = await MedicineSearchIndex.find({
      normalizedName: { $in: normalizedMedicines }
    });

    if (!medicineDocs.length) {
      return res.json({
        success: true,
        data: []
      });
    }

    const medicineIds = [
      ...new Set(medicineDocs.map(m => m.medicineId.toString()))
    ];

    // STEP 3: find nearby pharmacies
    const nearbyPharmacies = await Pharmacy.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [longitude, latitude]
          },
          $maxDistance: 5000
        }
      }
    }).limit(50);

    if (!nearbyPharmacies.length) {
      return res.json({
        success: true,
        data: []
      });
    }

    const pharmacyIds = nearbyPharmacies.map(p => p._id);

    // STEP 4: find inventory
    const inventory = await Inventory.find({
      medicineId: { $in: medicineIds },
      pharmacyId: { $in: pharmacyIds },
      stock: { $gt: 0 }
    }).populate("pharmacyId");

    if (!inventory.length) {
      return res.json({
        success: true,
        data: []
      });
    }

    // STEP 5: group results by pharmacy
    const pharmacyMap = new Map();

    for (const item of inventory) {
      const pid = item.pharmacyId._id.toString();

      if (!pharmacyMap.has(pid)) {
        pharmacyMap.set(pid, {
          pharmacyId: pid,
          name: item.pharmacyId.name,
          rating: item.pharmacyId.rating,
          location: item.pharmacyId.location,
          medicinesAvailable: new Set()
        });
      }

      const pharmacy = pharmacyMap.get(pid);
      pharmacy.medicinesAvailable.add(item.medicineId.toString());
    }

    const candidates = Array.from(pharmacyMap.values()).slice(0, 20);

    // STEP 6: prepare Google Distance API
    const destinations = candidates
      .map(p => {
        const coords = p.location.coordinates;
        return `${coords[1]},${coords[0]}`;
      })
      .join("|");

    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/distancematrix/json",
      {
        params: {
          origins: `${latitude},${longitude}`,
          destinations,
          key: process.env.GOOGLE_API_KEY
        }
      }
    );

    const elements = response.data.rows[0].elements;

    // STEP 7: build final results
    const results = candidates.map((p, index) => {
      const availableCount = p.medicinesAvailable.size;
      const requestedCount = medicines.length;

      return {
        pharmacyId: p.pharmacyId,
        name: p.name,
        rating: p.rating,
        location: p.location,

        availableMedicines: availableCount,
        requestedMedicines: requestedCount,

        // boolean used by frontend
        available: availableCount === requestedCount,

        distance: elements[index]?.distance?.text || "N/A",
        duration: elements[index]?.duration?.text || "N/A",
        durationValue: elements[index]?.duration?.value || 999999
      };
    });

    // STEP 8: ranking
    results.sort((a, b) => {
      if (a.available !== b.available) {
        return b.available - a.available;
      }

      if (b.availableMedicines !== a.availableMedicines) {
        return b.availableMedicines - a.availableMedicines;
      }

      return a.durationValue - b.durationValue;
    });

    res.json({
      success: true,
      requestedMedicines: medicines,
      count: results.length,
      data: results
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Multi medicine search failed"
    });
  }
};