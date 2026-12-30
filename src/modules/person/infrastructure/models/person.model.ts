import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  AllowNull,
  Unique,
  CreatedAt,
  UpdatedAt,
  AutoIncrement
} from 'sequelize-typescript';

export interface PersonAttributes {
  id: string;
  number?: number;
  name: string;
  birthDate: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PersonCreationAttributes {
  id?: string;
  number?: number;
  name: string;
  birthDate: string;
}

@Table({
  tableName: 'person',
  timestamps: true,
  underscored: true,
})
export class PersonModel
  extends Model<PersonAttributes, PersonCreationAttributes>
  implements PersonAttributes {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID })
  declare id: string;

  @Unique(true)
  @AutoIncrement
  @Column({ type: DataType.INTEGER })
  declare number: number;

  @AllowNull(false)
  @Column({ type: DataType.STRING(255) })
  declare name: string;

  @AllowNull(false)
  @Column({ type: DataType.DATEONLY, field: 'birth_date' })
  declare birthDate: string;

  @CreatedAt
  @Column({ type: DataType.DATE, field: 'created_at' })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ type: DataType.DATE, field: 'updated_at' })
  declare updatedAt: Date;
}
