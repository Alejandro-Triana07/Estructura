import { Router } from "express";
import {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
} from "../controllers/courses.controller";
import { validate } from "../middlewares/validate.middleware";
import { courseSchema, updateCourseSchema } from "../schemas/course.schema";

const router = Router();

router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.post("/", validate(courseSchema), createCourse);
router.put("/:id", validate(updateCourseSchema), updateCourse);
router.delete("/:id", deleteCourse);

export default router;