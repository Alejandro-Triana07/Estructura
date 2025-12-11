import { z } from "zod";

export const enrollementSchema = z.object({
    studentId: z.number().int().positive("El ID del estudiante debe ser un número positivo"),
    courseId: z.number().int().positive("El ID del curso debe ser un número positivo")
});

export const updateEnrollementSchema = z.object({
    studentId: z.number().int().positive("El ID del estudiante debe ser un número positivo").optional(),
    courseId: z.number().int().positive("El ID del curso debe ser un número positivo").optional()
});

export type EnrollementInput = z.infer<typeof enrollementSchema>;
export type UpdateEnrollementInput = z.infer<typeof updateEnrollementSchema>;