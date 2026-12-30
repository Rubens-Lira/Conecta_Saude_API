import { DomainException, type DomainErrorKind, type DomainExceptionOptions } from "./domain.exception.js";

export class ValidationDomainException extends DomainException {
  readonly code: 'VALIDATION_ERROR';
  readonly kind: DomainErrorKind = 'VALIDATION';

  constructor(message: string, options?: Omit<DomainExceptionOptions, 'kind'>) {
    super(message, options);
  }
}

export class ConflictDomainException extends DomainException {
  readonly code = 'CONFLICT';
  readonly kind: DomainErrorKind = 'CONFLICT';

  constructor(message: string, options?: Omit<DomainExceptionOptions, 'kind'>) {
    super(message, options);
  }
}

export class NotFoundDomainException extends DomainException {
  readonly code = 'NOT_FOUND';
  readonly kind: DomainErrorKind = 'NOT_FOUND';

  constructor(message: string, options?: Omit<DomainExceptionOptions, 'kind'>) {
    super(message, options);
  }
}