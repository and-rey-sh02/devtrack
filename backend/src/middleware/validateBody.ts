import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../errors/AppError.js";

export function validateBody<T>(
  schema: ZodType<T>
): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      next(
        new AppError(
          "Validation failed",
          400,
          result.error.issues
        )
      );
      return;
    }

    req.body = result.data;

    next();
  };
}