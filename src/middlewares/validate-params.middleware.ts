import { Request, Response, NextFunction } from "express";
import { z } from "zod";

const idSchema = z.object({
    id: z.string().regex(/^\d+$/, "El ID debe ser un número válido")
});

export function validateIdParam(req: Request, res: Response, next: NextFunction) {
    try {
        idSchema.parse(req.params);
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
        return res.status(400).json({ message: "ID inválido" });
    }
}
                       