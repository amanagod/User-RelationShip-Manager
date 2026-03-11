import { z } from 'zod';

const objectIdRegex = /^[a-f\d]{24}$/i;

export const createRelationSchema = z.object({
  body: z.object({
    fromId: z.string().regex(objectIdRegex, 'Invalid fromId'),
    toId: z.string().regex(objectIdRegex, 'Invalid toId'),
  }),
});

export const removeRelationSchema = createRelationSchema;
