export type DomainErrorKind =
  | 'VALIDATION'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'FORBIDDEN'
  | 'UNAUTHORIZED'
  | 'INVARIANT';

export interface DomainExceptionOptions {
  code?: string;
  kind?: DomainErrorKind;
  details?: Record<string, unknown>;
  cause?: unknown;
}
export abstract class DomainException extends Error {
  abstract readonly code: string;
  abstract readonly kind: DomainErrorKind;
  readonly details?: Record<string, unknown>;
  readonly isOperational = true; 

  constructor(message: string, options?: DomainExceptionOptions) {
    super(message, options?.cause !== undefined ? {cause: options.cause} : undefined);
    this.name = new.target.name;
    this.details = options?.details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
