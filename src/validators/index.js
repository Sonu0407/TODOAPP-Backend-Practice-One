import { body } from "express-validator";
import validator from "validator";
import {
  AvailableTaskPriorities,
  AvailableTaskStatuses,
} from "../utils/constants.js";

const userRegisterValidator = () => {
  return [
    body("email")
      .isString()
      .withMessage("Email must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .bail()
      .isEmail()
      .withMessage("Email is invalid")
      .customSanitizer((value) => value.toLowerCase()),
    body("username")
      .isString()
      .withMessage("Username must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .bail()
      .customSanitizer((value) => value.toLowerCase())
      .isLength({ min: 3, max: 30 })
      .withMessage("Username must be between 3 and 30 characters")
      .bail()
      .matches(/^[a-z0-9_]+$/)
      .withMessage(
        "Username can only contain lowercase letters, numbers, and underscores",
      ),
    body("password")
      .isString()
      .withMessage("Password must be a string")
      .bail()
      .notEmpty()
      .withMessage("Password is required")
      .bail()
      .isLength({ min: 8, max: 64 })
      .withMessage("Password must be between 8 and 64 characters"),
    body("confirm_password")
      .isString()
      .withMessage("Confirm_password must be a string")
      .bail()
      .custom((value, { req }) => value === req.body.password) // .custom() allows you to write your own validation rule when the built-in validators are not enough.
      // { req } This gets the req object from the second argument (the validation context).We use req to access other data submitted by the user. In this case req.body.password
      .withMessage("Passwords do not match"),
  ];
};

const userLoginValidator = () => {
  return [
    body("identifier")
      .isString()
      .withMessage("Username or email must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Username or email is required")
      .bail()
      .customSanitizer((value) => value.toLowerCase())
      .custom((value) => {
        const isEmail = validator.isEmail(value);
        const isUsername = /^[a-z0-9_]{3,30}$/.test(value);

        return isEmail || isUsername;
      })
      .withMessage("Please enter a valid username or email address"),
    body("password")
      .isString()
      .withMessage("Password must be a string")
      .bail()
      .notEmpty()
      .withMessage("Password is required")
      .bail()
      .isLength({ min: 8, max: 64 })
      .withMessage("Password must be between 8 and 64 characters"),
  ];
};

const userForgotPasswordValidator = () => {
  return [
    body("email")
      .isString()
      .withMessage("Email must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .bail()
      .isEmail()
      .withMessage("Email is invalid")
      .customSanitizer((value) => value.toLowerCase()),
  ];
};

const userResetForgotPasswordValidator = () => {
  return [
    body("newPassword")
      .isString()
      .withMessage("Password must be string")
      .bail()
      .notEmpty()
      .withMessage("Password is required")
      .bail()
      .isLength({ min: 8, max: 64 })
      .withMessage("Password must be between 8 and 64 characters"),
  ];
};

const userChangeCurrentPasswordValidator = () => {
  return [
    body("oldPassword")
      .isString()
      .withMessage("Password must be string")
      .bail()
      .notEmpty()
      .withMessage("Password is required")
      .bail()
      .isLength({ min: 8, max: 64 })
      .withMessage("Password must be between 8 and 64 characters"),
    body("newPassword")
      .isString()
      .withMessage("Password must be string")
      .bail()
      .notEmpty()
      .withMessage("Password is required")
      .bail()
      .isLength({ min: 8, max: 64 })
      .withMessage("Password must be between 8 and 64 characters"),
  ];
};

const userCreateTodoListValidator = () => {
  return [
    body("title")
      .isString()
      .withMessage("Title must be in string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .bail()
      .isLength({ max: 100 })
      .withMessage("Title must be at most 100 characters")
      .customSanitizer(
        (value) => value.charAt(0).toUpperCase() + value.slice(1),
      ),
  ];
};

const userUpdateTodoListValidator = () => {
  return [
    body("title")
      .isString()
      .withMessage("Title must be in string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .bail()
      .isLength({ max: 100 })
      .withMessage("Title must be at most 100 characters")
      .customSanitizer(
        (value) => value.charAt(0).toUpperCase() + value.slice(1),
      ),
  ];
};

const userCreateTaskValidator = () => {
  return [
    body("title")
      .isString()
      .withMessage("Title must be in string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .bail()
      .isLength({ max: 100 })
      .withMessage("Title must be at most 100 characters")
      .customSanitizer(
        (value) => value.charAt(0).toUpperCase() + value.slice(1),
      ),
    body("description")
      .optional()
      .isString()
      .withMessage("Description must be in string")
      .bail()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description must be at most 1000 characters"),
    body("status")
      .optional()
      .isString()
      .withMessage("Status must be a string")
      .bail()
      .trim()
      .isIn(AvailableTaskStatuses)
      .withMessage(
        `Status must be one of: ${AvailableTaskStatuses.join(", ")}`,
      ),
    body("priority")
      .optional()
      .isString()
      .withMessage("Priority must be a string")
      .bail()
      .trim()
      .isIn(AvailableTaskPriorities)
      .withMessage(
        `Priority must be one of: ${AvailableTaskPriorities.join(", ")}`,
      ),
    body("dueDate")
      .optional({ values: null })
      .isISO8601()
      .withMessage("Due date must be a valid ISO date (e.g. 2026-12-28)")
      .toDate(),
    body("attachments")
      .optional()
      .isArray({ max: 10 })
      .withMessage("Attachments must be an array with at most 10 items"),
    body("attachments.*.url")
      .isURL()
      .withMessage("Each attachment must have a valid URL"),
    body("attachments.*.mimeType")
      .isString()
      .withMessage("Attachment mimeType must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Attachment mimeType is required"),
    body("attachments.*.size")
      .isFloat({ min: 0 })
      .withMessage("Attachment size must be a non-negative number")
      .toFloat(),
  ];
};

const userUpdateTaskValidator = () => {
  return [
    body("title")
      .optional()
      .isString()
      .withMessage("Title must be in string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .bail()
      .isLength({ max: 100 })
      .withMessage("Title must be at most 100 characters")
      .customSanitizer(
        (value) => value.charAt(0).toUpperCase() + value.slice(1),
      ),
    body("description")
      .optional()
      .isString()
      .withMessage("Description must be in string")
      .bail()
      .trim()
      .isLength({ max: 1000 })
      .withMessage("Description must be at most 1000 characters"),
    body("status")
      .optional()
      .isString()
      .withMessage("Status must be a string")
      .bail()
      .trim()
      .isIn(AvailableTaskStatuses)
      .withMessage(
        `Status must be one of: ${AvailableTaskStatuses.join(", ")}`,
      ),
    body("priority")
      .optional()
      .isString()
      .withMessage("Priority must be a string")
      .bail()
      .trim()
      .isIn(AvailableTaskPriorities)
      .withMessage(
        `Status must be one of: ${AvailableTaskPriorities.join(", ")}`,
      ),
    body("dueDate")
      .optional({ values: null })
      .isISO8601()
      .withMessage("Due date must be a valid ISO date (e.g. 2026-12-28)")
      .toDate(),
    body("attachments")
      .optional()
      .isArray({ max: 10 })
      .withMessage("Attachments must be an array with at most 10 items"),
    body("attachments.*.url")
      .isURL()
      .withMessage("Each attachment must have a valid URL"),
    body("attachments.*.mimeType")
      .isString()
      .withMessage("Attachment mimeType must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Attachment mimeType is required"),
    body("attachments.*.size")
      .isFloat({ min: 0 })
      .withMessage("Attachment size must be a non-negative number")
      .toFloat(),
  ];
};

const userCreateSubTaskValidator = () => {
  return [
    body("title")
      .isString()
      .withMessage("Title must be in string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .bail()
      .isLength({ max: 100 })
      .withMessage("Title must be at most 100 characters")
      .customSanitizer(
        (value) => value.charAt(0).toUpperCase() + value.slice(1),
      ),
  ];
};

const userUpdateSubTaskValidator = () => {
  return [
    body("title")
      .optional()
      .isString()
      .withMessage("Title must be in string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .bail()
      .isLength({ max: 100 })
      .withMessage("Title must be at most 100 characters")
      .customSanitizer(
        (value) => value.charAt(0).toUpperCase() + value.slice(1),
      ),
    body("isCompleted")
      .optional()
      .isBoolean({ strict: true })
      .withMessage("isCompleted must be a boolean"),
  ];
};

const userCreateTodoListNote = () => {
  return [
    body("content")
      .isString()
      .withMessage("Content must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Content is required")
      .bail()
      .isLength({ max: 2000 })
      .withMessage("Content must be at most 2000 characters"),
  ];
};

const userUpdateTodoListNote = () => {
  return [
    body("content")
      .isString()
      .withMessage("Content must be a string")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Content is required")
      .bail()
      .isLength({ max: 2000 })
      .withMessage("Content must be at most 2000 characters"),
  ];
};

export {
  userRegisterValidator,
  userLoginValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
  userChangeCurrentPasswordValidator,
  userCreateTodoListValidator,
  userUpdateTodoListValidator,
  userCreateTaskValidator,
  userUpdateTaskValidator,
  userCreateSubTaskValidator,
  userUpdateSubTaskValidator,
  userCreateTodoListNote,
  userUpdateTodoListNote,
};
