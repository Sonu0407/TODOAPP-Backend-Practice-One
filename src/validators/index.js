import { body } from "express-validator";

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
      .isLength({ min: 15, max: 128 })
      .withMessage("Password must be between 15 and 128 characters"),
    body("confirm_password")
      .isString()
      .withMessage("Confirm_password must be a string")
      .bail()
      .custom((value, { req }) => value === req.body.password) // .custom() allows you to write your own validation rule when the built-in validators are not enough.
      // { req } This gets the req object from the second argument (the validation context).We use req to access other data submitted by the user. In this case req.body.password
      .withMessage("Passwords do not match"),
  ];
};

export { userRegisterValidator };
