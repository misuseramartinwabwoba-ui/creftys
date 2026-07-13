import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const validate = (schema: z.ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (e: any) {
      res.status(400).json({ error: 'Validation failed', details: e.errors });
    }
  };
};

export const registerSchema = z.object({
  phone: z.string().regex(/^\+256\d{9}$/),
  password: z.string().min(8),
  name: z.string().min(2).max(50),
  role: z.enum(['seeker','broker','agency']).optional()
});

export const loginSchema = z.object({
  phone: z.string(),
  password: z.string()
});

export const propertySchema = z.object({
  title: z.string().min(5),
  price: z.number().int().positive(),
  location: z.string(),
  district: z.string().optional(),
  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().int().min(0).optional(),
  area: z.number().int().optional(),
  type: z.string(),
  purpose: z.enum(['SALE','RENT']),
  images: z.array(z.string().url()).optional()
});
