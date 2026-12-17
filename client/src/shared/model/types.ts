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

export class ApiError extends Error {
    constructor(
        public readonly status: number,
        message: string,
        public readonly errors?: { field: string; message: string }[]
    ) {
        super(message);
        this.name = "ApiError";
    }
}