import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true,
    trim: true
  },

  normalizedName: {
    type: String,
    required: true,
    unique: true
  },

  salt: {
    type: String,
    trim: true
  },

  manufacturer: String,

  category: String,

  uses: [String],

  sideEffects: [String]
},
{ timestamps: true }
);

medicineSchema.pre("save", function(next) {

  this.normalizedName = this.name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");

  next();

});

// text search index
medicineSchema.index({ name: "text", salt: "text" });
medicineSchema.index({ normalizedName: 1 });
export default mongoose.model("Medicine", medicineSchema);