import Medicine from "../models/medicine.js";

export const searchMedicines = async (req, res) => {

  try {

    const q = req.query.q.toLowerCase().trim();

    const medicines = await Medicine.find({
      normalizedName: { $regex: q }
    }).limit(10);

    res.json({
      success: true,
      data: medicines
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Search failed"
    });

  }

};

export const addMedicine = async (req, res) => {

  const { name } = req.body;

  const normalized = name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");

  const existing = await Medicine.findOne({
    normalizedName: normalized
  });

  if (existing) {

    return res.json({
      success: true,
      message: "Medicine already exists",
      data: existing
    });

  }

  const medicine = new Medicine({
    name,
    normalizedName: normalized
  });

  await medicine.save();

  res.json({
    success: true,
    data: medicine
  });

};