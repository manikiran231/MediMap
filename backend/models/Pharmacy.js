import mongoose from "mongoose";

const pharmacySchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true
  },

  address: String,

  contact: String,

  rating: {
    type: Number,
    default: 0
  },

  location: {
    type: {
      type: String,
      enum: ["Point"],
      required: true
    },

    coordinates: {
      type: [Number],
      required: true
    },
  },
  rating:{
      type: Number,
      min: 0,
      max: 5,
      default: 3,
      required: true
    },

  openingHours: String
},
{ timestamps: true }
);

// required for geo queries
pharmacySchema.index({ location: "2dsphere" });

export default mongoose.model("Pharmacy", pharmacySchema);