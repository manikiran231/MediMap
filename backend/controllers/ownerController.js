import Owner from "../models/owner.js";
import Pharmacy from "../models/Pharmacy.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerOwner = async (req, res) => {

  try {
    const { storeName, email, password, latitude, longitude } = req.body;
    const existing = await Owner.findOne({ email });
    if (existing)
      return res.status(400).json({
        message: "Owner already exists"
      });

    const pharmacy = new Pharmacy({
      name: storeName,
      location: {
        type: "Point",
        coordinates: [longitude, latitude]
      }
    });

    await pharmacy.save();

    const owner = new Owner({
      name: storeName,
      email,
      password,
      pharmacyId: pharmacy._id
    });

    await owner.save();
    res.json({
      success: true,
      message: "Owner registered"
    });

  } catch (error) {

    res.status(500).json({
      success: false
    });
    console.error(error);
  }

};

export const loginOwner = async (req, res) => {

  try {

    const { email, password } = req.body;

    const owner = await Owner.findOne({ email });

    if (!owner)
      return res.status(404).json({
        message: "Owner not found"
      });

    const valid = await bcrypt.compare(
      password,
      owner.password
    );

    if (!valid)
      return res.status(401).json({
        message: "Invalid password"
      });

    const token = jwt.sign(
      {
        ownerId: owner._id,
        pharmacyId: owner.pharmacyId
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      token
    });

  } catch (error) {

    res.status(500).json({
      success: false
    });

  }

};