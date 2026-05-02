import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
{
  pharmacyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Pharmacy",
    required: true
  },

  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  stock: {
    type: Number,
    default: 0
  },

  expiryDate:{
    type: Date,
    required: true
  }
},
{ timestamps: true }
);

// critical indexes
inventorySchema.index({ medicineId: 1 });
inventorySchema.index({ pharmacyId: 1 });
inventorySchema.index(
  { pharmacyId: 1, medicineId: 1, expiryDate: 1 },
  { unique: true }
);

export default mongoose.model("Inventory", inventorySchema);