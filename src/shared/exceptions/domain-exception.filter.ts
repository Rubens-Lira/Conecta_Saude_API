import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { DomainException, type DomainErrorKind } from './domain.exception.js';

const KIND_TO_HTTP_STATUS: Record<DomainErrorKind, number> = {
  VALIDATION: HttpStatus.BAD_REQUEST,
  NOT_FOUND: HttpStatus.NOT_FOUND,
  CONFLICT: HttpStatus.CONFLICT,
  FORBIDDEN: HttpStatus.FORBIDDEN,
  UNAUTHORIZED: HttpStatus.UNAUTHORIZED,
  INVARIANT: HttpStatus.UNPROCESSABLE_ENTITY
};

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    if (exception instanceof DomainException) {
      const status = KIND_TO_HTTP_STATUS[exception.kind] ?? HttpStatus.BAD_REQUEST;
      this.logger.warn(`[${exception.code}] ${req.method} ${req.url}, ${exception.message}`);

      res.status(status).json({
        statusCode: status,
        code: exception.code,
        message: exception.message,
        details: exception.details,
        path: req.url,
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse();

      res.status(status).json({
        statusCode: status,
        code: 'HTTP_EXCEPTION',
        message: typeof response === 'string' ? response : (response as { message?: unknown }).message ?? exception.message,
        path: req.url,
        timestamp: new Date().toISOString()
      });
      return;
    }

    this.logger.error(
      `Unhandled error on ${req.method} ${req.url}`,
      exception instanceof Error ? exception.stack : String(exception)
    );

    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Unexpected internal error',
      path: req.url,
      timestamp: new Date().toISOString(),
    });
  }
}