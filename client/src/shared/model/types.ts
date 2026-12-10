export type ApiResponse<T> = {
    data: T,
    success: true
} | {
    error: {
        message: string
    },
    success: false
} | {
    error: {
        field: string,
        message: string
    }[],
    success: false
}