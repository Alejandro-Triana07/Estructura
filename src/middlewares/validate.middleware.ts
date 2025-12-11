import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export function validate(schema: ZodSchema) {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error: any) {
            if (error.errors) {
                const messages = error.errors.map((err: any) => ({
                    field: err.path.join('.'),
                    message: err.message
                }));
                return res.status(400).json({ 
                    message: "Error de validación",
                    errors: messages 
                });
            }
            return res.status(400).json({ message: "Error de validación" });
        }
    };
}