import { User } from "../models/user.models.js";
import { asyncHandler } from "../utils/async-handler.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";

const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password, confirm_password } = req.body;

  const existedUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existedUser) {
    throw new ApiError(409, "User with email or username already exists", []);
  }

  if (confirm_password !== password) {
    throw new ApiError(400, { message: "Confirm password does not match" });
  }

  const user = await User.create({
    username,
    email,
    password,
    isEmailVerified: false,
  });

  await user.save();

  const createdUser = await User.findOne(user._id).select(
    "-password -refreshToken -accessToken -emailVerificationToken -emailVerificationExpiry",
  );

  return res
    .status(201)
    .json(
      new ApiResponse(
        200,
        { user: createdUser },
        "User Registered Successfully",
      ),
    );
});

export { registerUser };
