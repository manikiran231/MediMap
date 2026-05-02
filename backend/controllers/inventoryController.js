import Inventory from "../models/Inventory.js";
import MedicineSearchIndex from "../models/MedicineSearchIndex.js";
import Medicine from "../models/medicine.js";
import Pharmacy from "../models/Pharmacy.js";
import csv from "csv-parser";
import fs from "fs";

export const updateInventory = async (req, res) => {

  try {
    const name= req.body.name;
    const price = Number(req.body.price);
    const stock = Number(req.body.stock);
    const expiryDate = new Date(req.body.expiryDate);

    const normalizedName = name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");

    let medicine = await Medicine.findOne({
      normalizedName
    });

    if (!medicine) {
      medicine = new Medicine({
        name,
        normalizedName
      });
      await medicine.save();
    }

    const pharmacyId = req.user.pharmacyId;

    const existing = await Inventory.findOne({
      pharmacyId,
      medicineId: medicine._id,
      expiryDate: new Date(expiryDate)
    });

    if (existing) {
      existing.stock += stock;
      existing.price = price;

      await existing.save();

      return res.json({ message: "Batch stock updated" });
    }

    const inventory = new Inventory({
      pharmacyId,
      medicineId: medicine._id,
      price,
      stock,
      expiryDate
    });

    await inventory.save();
    await MedicineSearchIndex.updateOne(
      {
        medicineId: medicine._id,
        pharmacyId: pharmacyId
      },
      {
        medicineName: medicine.name,
        normalizedName: medicine.normalizedName,
        price: price,
        stock: stock
      },
      { upsert: true }
    );

    res.json({
      success: true,
      message: "Inventory updated"
    });

  } catch (error) {
    console.error("Error updating inventory:", error);
    res.status(500).json({
      success: false,
      message: "Update failed"
    });

  }

};

export const getOwnerInventory = async (req, res) => {

  try {

    const pharmacyId = req.user.pharmacyId;

    const inventory = await Inventory.find({
      pharmacyId
    }).populate("medicineId");

    const data = inventory.map(i => ({
      _id: i._id,
      name: i.medicineId.name,
      price: i.price,
      stock: i.stock,
      expiryDate: i.expiryDate
    }));

    res.json({
      success: true,
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false
    });

  }

};

export const bulkUploadInventory = async (req, res) => {

  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", async () => {

      const pharmacyId = req.user.pharmacyId;

      for (const row of results) {

        const medicine = await Medicine.findOne({
          name: { $regex: row.medicine, $options: "i" }
        });

        if (!medicine) continue;

        await Inventory.updateOne(
          {
            pharmacyId,
            medicineId: medicine._id
          },
          {
            price: row.price,
            stock: row.stock,
            expiryDate: row.expiry
          },
          { upsert: true }
        );

      }

      res.json({
        success: true,
        message: "Bulk upload complete"
      });

    });

};