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

export { sendSuccessResponse }
