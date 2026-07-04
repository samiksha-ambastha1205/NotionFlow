import { NextFunction, Request, Response } from "express";
import { AnyZodObject, ZodError } from "zod";
import { ApiError } from "../utils/ApiError";

// Validates req.{body,params,query} against a Zod schema shaped like
// { body?, params?, query? }. On failure, forwards a 400 ApiError with a
// flattened field-level error map so the frontend can highlight inputs.
export const validate =
  (schema: AnyZodObject) => (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const fieldErrors = err.flatten().fieldErrors;
        next(ApiError.badRequest("Validation failed", fieldErrors));
        return;
      }
      next(err);
    }
  };
