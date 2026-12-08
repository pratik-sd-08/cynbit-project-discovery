import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema({
  referenceCode: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 150 },
  company: { type: String, trim: true, maxlength: 100, default: "" },
  service: { type: String, required: true, enum: ["Web Development", "AI Automation", "Mobile Application", "Cloud Solutions"] },
  description: { type: String, required: true, maxlength: 3000 },
  features: { type: [String], default: [] },
  budget: { type: String, required: true },
  timeline: { type: String, required: true },
  projectBrief: { type: String, required: true, maxlength: 5000 }
}, { timestamps: true });

export default mongoose.model("Inquiry", inquirySchema);