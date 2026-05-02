import mongoose from "mongoose";
import bcrypt from "bcrypt";

const ownerSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  pharmacyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Pharmacy"
  }

}, { timestamps: true });

ownerSchema.pre("save", async function(next) {

  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10);

  next();

});

export default mongoose.model("Owner", ownerSchema);