const sendSuccessResponse = (
    res,
    message = 'Request successful',
    data = '',
    statusCode = 200,
) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    })
}

const createError = (errorMessage, errorStatusCode) => {
    const error = new Error(errorMessage)
    error.status = errorStatusCode
    return error
}

export { sendSuccessResponse, createError }
