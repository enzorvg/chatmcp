import { Request, Response, NextFunction, RequestHandler } from "express";
import z, { ZodError } from "zod";


export function connectionRequired(req: Request, res: Response, next: NextFunction): void {
  if (!req.session?.user) {
    res.redirect("/user/login");
  }
  else{
  next()
  }
 ;
}

export function validateBody<T>(schema: z.Schema<T>): RequestHandler {
    return (req : Request, res : Response, next) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
      throw new Error((error as ZodError).message)
        // throw new Error(JSON.parse((error as ZodError).message)[0].message)
    }
    }
}

