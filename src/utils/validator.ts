import { Request, Response, RequestHandler } from 'express';
import { z } from 'zod';
import { ZodError } from 'zod/v4';

export function validateBody<T>(schema: z.Schema<T>): RequestHandler {
    return (req : Request, res : Response, next) => {
    // eslint-disable-next-line no-useless-catch
    try {
        schema.parse(req.body);
        next();
    } catch (error) {

        throw new Error(JSON.parse((error as ZodError).message)[0].message)
    }
    }
}

export function validateParams<T>(schema: z.Schema<T>): RequestHandler {
    return (req : Request, res : Response, next) => {
    // eslint-disable-next-line no-useless-catch
    try {
        schema.parse(req.params);
        next();
    } catch (error) {

        throw new Error(JSON.parse((error as ZodError).message)[0].message)
    }
    }
}