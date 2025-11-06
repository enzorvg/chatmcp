import { Request, Response, NextFunction } from "express";


export function connectionRequired(req: Request, res: Response, next: NextFunction): void {
  if (!req.session?.user) {
    if (req.session) {
    
      (req.session as any).returnTo = req.originalUrl || req.url;
    }
    return res.redirect("/user/login");
  }
  next();
}