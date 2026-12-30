export interface PersonProps {
  id: string;
  number?: number;
  name: string;
  birthDate: string; // 'YYYY-MM-DD'
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreatePersonProps {
  id?: string;
  name: string;
  birthDate: string; // 'YYYY-MM-DD'
}

export interface UpdatePersonProps {
  id: string;
  name?: string;
  birthDate?: string; // 'YYYY-MM-DD'
}

export class Person {
  private readonly _id: string;
  private readonly _number?: number;
  private _name: string;
  private _birthDate: string;
  private readonly _createdAt?: Date;
  private readonly _updatedAt?: Date;

  private constructor(props: PersonProps) {
    this._id = props.id;
    this._number = props.number;
    this._name = props.name;
    this._birthDate = props.birthDate;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(props: CreatePersonProps, idGenerator: () => string): Person {
    const id = Person.validateId(props.id ?? idGenerator());
    const name = Person.validateAndNormalizeName(props.name);
    const birthDate = Person.validateBirthDate(props.birthDate);

    return new Person({
      id,
      name,
      birthDate,
    });
  }

  static reconstitute(props: PersonProps): Person {
    return new Person({
      id: Person.validateId(props.id),
      number: props.number,
      name: Person.validateAndNormalizeName(props.name),
      birthDate: Person.validateBirthDate(props.birthDate),
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    });
  }

  rename(newName: string): void {
    this._name = Person.validateAndNormalizeName(newName);
  }

  changeBirthDate(newBirthDate: string): void {
    this._birthDate = Person.validateBirthDate(newBirthDate);
  }

  private static validateId(id: string): string {
    const trimmed = id.trim();
    if (!trimmed) {
      throw new Error('Person id cannot be empty.');
    }
    return trimmed;
  }

  private static validateAndNormalizeName(name: string): string {
    const normalized = name.trim().replace(/\s+/g, ' ');
    if (normalized.length < 2) {
      throw new Error('Person name must have at least 2 characters.');
    }
    if (normalized.length > 255) {
      throw new Error('Person name cannot exceed 255 characters.');
    }
    return normalized;
  }

  private static validateBirthDate(birthDate: string): string {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
    if (!match) {
      throw new Error('Birth date must follow YYYY-MM-DD format.');
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    // Garante que a data existe no calendário (ex.: rejeita 2026-02-30)
    const utcDate = new Date(Date.UTC(year, month - 1, day));
    const isRealCalendarDate =
      utcDate.getUTCFullYear() === year &&
      utcDate.getUTCMonth() === month - 1 &&
      utcDate.getUTCDate() === day;

    if (!isRealCalendarDate) {
      throw new Error('Invalid calendar birth date.');
    }

    const todayUtc = Person.getTodayUtcDateOnly();
    if (birthDate > todayUtc) {
      throw new Error('Birth date cannot be in the future.');
    }

    return birthDate;
  }

  private static getTodayUtcDateOnly(): string {
    return new Date().toISOString().slice(0, 10);
  }

  get id(): string {
    return this._id;
  }

  get number(): number | undefined {
    return this._number;
  }

  get name(): string {
    return this._name;
  }

  get birthDate(): string {
    return this._birthDate;
  }

  get createdAt(): Date | undefined {
    return this._createdAt;
  }

  get updatedAt(): Date | undefined {
    return this._updatedAt;
  }
}
