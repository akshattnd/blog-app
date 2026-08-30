export const safeAction = (fn: Function) => async (...args: any[]) => {
  try {
    return await fn(...args);
  } catch (error) {
    console.error(error);
   return Response.json({
      error: (error as Error).message,
      success: false,
      message: "Internal Server Error",
    }, { status: 500 });
  }
};