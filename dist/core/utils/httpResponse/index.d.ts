import { Response } from "express";
interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}
export declare const sendSuccessResponse: (res: Response, status: number, message: string, data?: any, meta?: any) => Response;
export declare const sendPaginatedSuccessResponse: (res: Response, status: number, message: string, data: any, pagination: PaginationMeta) => Response;
export declare const sendErrorResponse: (res: Response, status: number, message: string, errors?: any, code?: string) => Response;
export declare const ErrorResponses: {
    notFound: (res: Response, resource?: string) => Response<any, Record<string, any>>;
    unauthorized: (res: Response, message?: string) => Response<any, Record<string, any>>;
    forbidden: (res: Response, message?: string) => Response<any, Record<string, any>>;
    badRequest: (res: Response, message?: string, errors?: any) => Response<any, Record<string, any>>;
    serverError: (res: Response, message?: string) => Response<any, Record<string, any>>;
    validationError: (res: Response, errors: any) => Response<any, Record<string, any>>;
};
export declare const createPaginationMeta: (page: number, limit: number, total: number) => PaginationMeta;
export {};
