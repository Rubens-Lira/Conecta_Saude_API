import { ApiResponse, ApiResponseOptions } from "@nestjs/swagger";

export interface ApiErrorDocsOptions {
  status: number,
  code: string;
  message: string;
  description: string;
  detailsExample?: Record<string, unknown>;
}

export function ApiDomainErrorResponse(options: ApiErrorDocsOptions) {
  const responseOptions: ApiResponseOptions = {
    status: options.status,
    description: options.description,
    schema: {
      allOf: [  
        {
          properties: {
            statusCode: { type: 'number', example: options.status },
            code: { type: 'string', example: options.code },
            message: { type: 'string', example: options.message },
            details: options.detailsExample
              ? {
                type: 'object',
                additionalProperties: true,
                example: options.detailsExample,
              }
              : { type: 'object', additionalProperties: true, nullable: true },
            path: { type: 'string', example: '/person/create' },
            timestamp: { type: 'string', format: 'date-time', example: '2026-12-31T13:26:00.000Z' },
          },
          required: ['statusCode', 'code', 'message', 'timestamp'],
        },
      ],
    },
  };

  return ApiResponse(responseOptions);
}