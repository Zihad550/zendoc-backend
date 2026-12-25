import status from "http-status";
import { UserRole } from "../../database";
import {
  patientFilterableFields,
  patientOwnUpdatableFields,
} from "./patient.constants";
import { PatientServices } from "./patient.services";
import catchAsync from "../../utils/catchAsync";
import pick from "../../utils/pick";
import sendResponse from "../../utils/sendResponse";

const getAllFromDB = catchAsync(async (req, res) => {
  const filters = pick(req.query, patientFilterableFields);
  const options = pick(req.query, ["limit", "page", "sortBy", "sortOrder"]);

  const result = await PatientServices.getAllFromDB(filters, options);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Patient retrieval successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getByIdFromDB = catchAsync(async (req, res) => {
  const { id } = req.params;
  await PatientServices.checkOwnRecord(id, req.user);
  const result = await PatientServices.getByIdFromDB(id);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Patient retrieval successfully",
    data: result,
  });
});

const updateIntoDB = catchAsync(async (req, res) => {
  const { id } = req.params;
  await PatientServices.checkOwnRecord(id, req.user);
  const payload =
    req.user.role === UserRole.PATIENT
      ? pick(req.body, patientOwnUpdatableFields)
      : req.body;
  const result = await PatientServices.updateIntoDB(id, payload);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Patient updated successfully",
    data: result,
  });
});

const deleteFromDB = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await PatientServices.deleteFromDB(id);
  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Patient deleted successfully",
    data: result,
  });
});

const softDelete = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await PatientServices.softDelete(id);
  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "Patient soft deleted successfully",
    data: result,
  });
});

export const PatientControllers = {
  getAllFromDB,
  getByIdFromDB,
  updateIntoDB,
  deleteFromDB,
  softDelete,
};
