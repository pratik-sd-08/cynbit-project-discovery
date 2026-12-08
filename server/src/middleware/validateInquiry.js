import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(150),
  company: z.string().trim().max(100).optional().default(""),
  service: z.enum(["Web Development", "AI Automation", "Mobile Application", "Cloud Solutions"]),
  description: z.string().trim().min(20).max(3000),
  features: z.array(z.string().trim().min(1).max(100)).max(15).default([]),
  budget: z.enum(["Under ₹25,000", "₹25,000 - ₹50,000", "₹50,000 - ₹1,00,000", "₹1,00,000 - ₹5,00,000", "Above ₹5,00,000"]),
  timeline: z.enum(["Within 1 month", "1 - 3 months", "3 - 6 months", "Flexible"]),
  projectBrief: z.string().trim().min(20).max(5000)
});

export function validateInquiry(req, res, next) {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Please correct the submitted project details.",
      errors: parsed.error.issues.map(issue => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
  }
  req.validatedBody = parsed.data;
  next();
}