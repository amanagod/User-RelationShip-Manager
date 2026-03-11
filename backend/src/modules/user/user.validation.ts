import { z } from 'zod';

const objectIdRegex = /^[a-f\d]{24}$/i;

export const createUserSchema = z.object({
  body: z.object({
    username: z.string().min(1, 'Username is required').max(50).trim(),
    age: z.number({ required_error: 'Age is required' }).int().min(0).max(150),
    hobbies: z.array(z.string().trim()).default([]),
  }),
});

export const updateUserSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid user ID'),
  }),
  body: z.object({
    username: z.string().min(1).max(50).trim().optional(),
    age: z.number().int().min(0).max(150).optional(),
    hobbies: z.array(z.string().trim()).optional(),
  }),
});

export const addHobbySchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid user ID'),
  }),
  body: z.object({
    hobby: z.string().min(1, 'Hobby is required').max(50).trim(),
  }),
});

export const removeHobbySchema = addHobbySchema;

export const userIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(objectIdRegex, 'Invalid user ID'),
  }),
});
