import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";

const healthCheck = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, { message: "Server is running" }));
});

export { healthCheck };
// Health Check is basically a way to check whether your backend server is alive and responding to requests.
