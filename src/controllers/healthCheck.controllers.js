import { ApiResponse } from "../utils/api-response.js";

const healthCheck = (req, res) => {
  try {
    res
      .status(200)
      .json(new ApiResponse(200, { message: "Server is running" }));
  } catch (error) {}
};

export { healthCheck };
// Health Check is basically a way to check whether your backend server is alive and responding to requests.
