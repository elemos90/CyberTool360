import { z } from 'zod';
import { OpenMode, Role } from '@prisma/client';

// Auth
export const signupSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
  name: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

// Apps
export const createAppSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  slug: z.string().min(1, 'Slug é obrigatório').regex(/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífens'),
  description: z.string().optional(),
  url: z.string().url('URL inválida'),
  openMode: z.nativeEnum(OpenMode),
  allowlistDomains: z.string().optional(),
  icon: z.string().optional(),
  tags: z.string().optional(),
  active: z.boolean().optional(),
  order: z.number().int().optional(),
  categoryId: z.string(),
});

export const updateAppSchema = createAppSchema.partial().omit({ slug: true });

// Categories
export const createCategorySchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  slug: z.string().min(1, 'Slug é obrigatório').regex(/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífens'),
  icon: z.string().optional(),
  order: z.number().int().optional(),
});

export const updateCategorySchema = createCategorySchema.partial().omit({ slug: true });

// Users
export const updateUserSchema = z.object({
  name: z.string().optional(),
  email: z.string().email('Email inválido').optional(),
  role: z.nativeEnum(Role).optional(),
  avatarUrl: z.string().url('URL inválida').optional(),
});

// Metrics
export const metricOpenSchema = z.object({
  appId: z.string(),
  referrer: z.string().optional(),
  userAgent: z.string().optional(),
});
