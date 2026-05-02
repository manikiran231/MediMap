import axios from "axios";

export const getPharmacyDetails = async (req, res) => {
  const { placeId } = req.params;

  if (!placeId) {
    return res.status(400).json({ success: false, message: "Place ID is required" });
  }

  try {
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

    const response = await axios.get(
      "https://maps.googleapis.com/maps/api/place/details/json",
      {
        params: {
          place_id: placeId,
          key: GOOGLE_API_KEY,
          fields:
            "name,formatted_address,formatted_phone_number,website,rating,opening_hours,geometry",
        },
      }
    );

    if (!response.data.result) {
      return res.status(404).json({ success: false, message: "Pharmacy not found" });
    }

    // Hardcoded medicine availability for now, replace with MongoDB later
    const pharmacyData = {
      ...response.data.result,
      available: true, // For now hardcoded
      distanceText: "N/A", // Optional, can calculate later
      duration: "N/A",
    };

    res.json({ success: true, data: pharmacyData });
  } catch (err) {
    console.error("Pharmacy details error:", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch pharmacy details" });
  }
};