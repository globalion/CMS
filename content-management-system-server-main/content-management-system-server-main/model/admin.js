import mongoose from "mongoose";

const Schema = mongoose.Schema;

// Captcha Schema
const captchaSchema = new Schema({
  captchaId: { type: String, required: true, unique: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 120 } // auto delete after 2 mins
});

export const CaptchaModel = mongoose.model('Captcha', captchaSchema);

// Admin Schema
const adminSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address']
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  role: {
    type: String,
    enum: ['admin', 'superadmin'],
    default: 'admin'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const AdminModel = mongoose.model('Admin', adminSchema);


