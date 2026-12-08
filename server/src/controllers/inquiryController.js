import { randomUUID } from "node:crypto";
import Inquiry from "../models/Inquiry.js";

export async function createInquiry(req, res, next) {
  try {
    const referenceCode = `CYN-${randomUUID().slice(0, 8).toUpperCase()}`;
    const inquiry = await Inquiry.create({ ...req.validatedBody, referenceCode });
    return res.status(201).json({
      success: true,
      message: "Project inquiry submitted successfully.",
      inquiryId: referenceCode,
      data: { id: inquiry._id, createdAt: inquiry.createdAt }
    });
  } catch (error) {
    next(error);
  }
}