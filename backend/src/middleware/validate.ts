import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        next(
          Object.assign(new Error('Validation failed'), {
            statusCode: 400,
            data: err.errors.map((e) => ({
              path: e.path.join('.'),
              message: e.message,
            })),
          })
        );
        return;
      }
      next(err);
    }
  };
}
