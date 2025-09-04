import mongoose, { Schema } from "mongoose";

//contact us
const ContactusSchema = new Schema({
  firstName: {
    en: { type: String, minlength: 3, required: true },
    mr: { type: String, minlength: 3, required: true },
  },
  lastName: {
    en: { type: String, minlength: 3, required: true },
    mr: { type: String, minlength: 3, required: true },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  phoneNumber: {
    type: Number,
    unique: true,
    required: true,
  },
  messeage: {
    en: { type: String, required: true },
    mr: { type: String, required: true },
  },
  createAt: {
    type: Date,
    default: Date.now,
  },
});
export const ContactusModel = mongoose.model("Contactus", ContactusSchema);

//Archaeologys
const ArchaeologySchema = new Schema({
  name: {
    en: { type: String, minlength: 3, required: true },
    mr: { type: String, minlength: 3, required: true },
  },
  post: {
    en: { type: String, minlength: 3, required: true },
    mr: { type: String, minlength: 3, required: true },
  },
  division: {
    en: { type: String, minlength: 5, required: true },
    mr: { type: String, minlength: 5, required: true },
  },
  address: {
    en: { type: String, required: true },
    mr: { type: String, required: true },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  contactNumber: [
    {
      type: Number,
      unique: true,
      required: true,
    },
  ],
  createAt: {
    type: Date,
    default: Date.now,
  },
});
export const ArchaeologyModel = mongoose.model(
  "Archaeology",
  ArchaeologySchema
);

//Museums
const MuseumsSchema = new Schema({
  name: {
    en: { type: String, minlength: 3, required: true },
    mr: { type: String, minlength: 3, required: true },
  },
  post: {
    en: { type: String, minlength: 3, required: true },
    mr: { type: String, minlength: 3, required: true },
  },
  meuseums: {
    en: { type: String, minlength: 5, required: true },
    mr: { type: String, minlength: 5, required: true },
  },
  address: {
    en: { type: String, required: true },
    mr: { type: String, required: true },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  contactNumber: [
    {
      type: Number,
      unique: true,
      required: true,
    },
  ],
  createAt: {
    type: Date,
    default: Date.now,
  },
});
export const MuseumsModel = mongoose.model("Museums", MuseumsSchema);

// Leadership
const leadershipSchema = new mongoose.Schema(
  {
    position: {
      en: { type: String, required: true, trim: true },
      mr: { type: String, required: true, trim: true },
    },
    name: {
      en: { type: String, required: true, trim: true },
      mr: { type: String, required: true, trim: true },
    },
    description: {
      en: { type: String, required: false },
      mr: { type: String, required: false },
    },
    imageUrl: {
      type: String,
      required: false,
    },
    order: {
      type: Number,
      required: false,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const LeadershipModel = mongoose.model("Leadership", leadershipSchema);
