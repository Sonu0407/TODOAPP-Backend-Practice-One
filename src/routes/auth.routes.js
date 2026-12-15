import Router from "express";
import {
  login,
  registerUser,
  logoutUser,
} from "../controllers/auth.controllers.js";
import { validate } from "../middlewares/validator.middleware.js";
import {
  userLoginValidator,
  userRegisterValidator,
} from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(userRegisterValidator(), validate, registerUser);
// first collect the errors -> send it to validate if there are or it will throw errors to user or else go to next function which in this case it is registerUser

router.route("/login").post(userLoginValidator(), validate, login);

// protected routes
router.route("/logout").post(verifyJWT, logoutUser);

export default router;
