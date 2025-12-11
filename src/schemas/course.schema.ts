import { z } from "zod";

export const courseSchema = z.object({
    code: z.string().min(1, "El código del curso es requerido"),
    name: z.string().min(1, "El nombre del curso es requerido"),
    capacity: z.number().int().positive("La capacidad debe ser un número positivo")
});

export const updateCourseSchema = z.object({
    code: z.string().min(1, "El código del curso es requerido").optional(),
    name: z.string().min(1, "El nombre del curso es requerido").optional(),
    capacity: z.number().int().positive("La capacidad debe ser un número positivo").optional()
});

export type CourseInput = z.infer<typeof courseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;