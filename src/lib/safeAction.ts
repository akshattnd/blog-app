export const safeAction = async <T, Args>(action:(args:Args) => Promise<T>, args:Args) => {
  try {
    return await action(args);
  } catch (error) {
    console.error(error);
    Response.json({
        error: (error as Error).message,
        success: false,
        message: "Internal Server Error",
    }, { status: 500 });
  }
};