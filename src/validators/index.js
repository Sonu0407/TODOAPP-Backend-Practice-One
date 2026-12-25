import { body } from "express-validator";
import validator from "validator";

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

const userCreateTodoList = () => {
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

const userUpdateTodoList = () => {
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

export {
  userRegisterValidator,
  userLoginValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator, // set route test it
  userChangeCurrentPasswordValidator, // set route test it
  userCreateTodoList,
  userUpdateTodoList,
};
