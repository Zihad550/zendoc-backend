import express from "express";
import { UserRole } from "../../database";
import auth from "../../middlewares/auth";
import { PatientControllers } from "./patient.controller";

const router = express.Router();

router.get(
  "/",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR),
  PatientControllers.getAllFromDB,
);

// A patient can read and update only their own record.
router.get(
  "/:id",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT),
  PatientControllers.getByIdFromDB,
);

router.patch(
  "/:id",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.PATIENT),
  PatientControllers.updateIntoDB,
);

router.delete(
  "/:id",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
  PatientControllers.deleteFromDB,
);
router.delete(
  "/soft/:id",
  auth(UserRole.SUPER_ADMIN, UserRole.ADMIN),
  PatientControllers.softDelete,
);

export const PatientRoutes = router;
