import { Request, Response, NextFunction, RequestHandler } from 'express';
import { z } from 'zod';

export function validateBody<T>(schema: z.Schema<T>): RequestHandler {
    return (req : Request, res : Response, next) => {
    // eslint-disable-next-line no-useless-catch
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        throw error
    }
    }
}