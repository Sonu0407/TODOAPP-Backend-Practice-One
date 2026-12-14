import { validationResult } from "express-validator";
import { ApiError } from "../utils/api-error.js";

export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  // 1. convert the collected validation errors into an array
  // 2. map() goes through the array one item at a time.
  // 3. push() adds a new item to the end of an array.
  // 4. { [err.path]: err.msg } This is a JavaScript computed property name. It means the property name will come from err.path, and its value will come from err.msg.

  const extractedErrors = [];
  errors.array().map((err) =>
    extractedErrors.push({
      [err.path]: err.msg,
    }),
  );
  throw new ApiError(422, "Recieved data is not valid", extractedErrors); // 422 error code is for unprocessable content
};
