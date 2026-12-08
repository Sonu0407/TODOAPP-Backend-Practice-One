const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => {
      next(err);
    });
  };
};

export { asyncHandler };
/*
    What is asyncHandler?

    asyncHandler is a reusable function that automatically handles errors in asynchronous controller functions.

    Why do we need it?
    - Avoid writing try...catch in every controller.
    - Keep controller code clean and simple.
    - Automatically catch errors from async operations.
    - Send errors to Express error-handling middleware.
    How does it work?
    1. Takes a controller function as an argument.
    2. Executes the controller with req, res, and next.
    3. Promise.resolve() handles the returned Promise.
    4. .catch() catches errors if something goes wrong.
    5. next(err) forwards the error to Express error middleware.
*/
