import mongoose from "mongoose";

const medicineSearchSchema = new mongoose.Schema(
{
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true
  },
  pharmacyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Pharmacy",
    required: true
  },
  medicineName: String,

  normalizedName: String,

  price: Number,

  stock: Number
}
);

medicineSearchSchema.index({ normalizedName: 1 });
medicineSearchSchema.index({ pharmacyId: 1 });
medicineSearchSchema.index({ medicineId: 1 });
medicineSearchSchema.index({ normalizedName: 1, pharmacyId: 1 });

export default mongoose.model(
  "MedicineSearchIndex",
  medicineSearchSchema
);