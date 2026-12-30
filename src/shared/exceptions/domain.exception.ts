export abstract class DomainException extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class ConflictDomainException extends DomainException {
  readonly code = 'CONFLICT';
}

export class NotFoundDomainException extends DomainException {
  readonly code = 'NOT FOUND';
}