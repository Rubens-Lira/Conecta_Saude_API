import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    ConfigModule,
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const env = configService.get<string>('NODE_ENV');
        const isSsl = configService.get<string>('database.ssl');

        return {
          dialect: 'postgres',
          host: configService.getOrThrow<string>('database.host'),
          port: Number.parseInt(
            configService.get<string>('database.port') ?? '5432',
            10,
          ),
          username: configService.get<string>('database.username'),
          password: configService.get<string>('database.password'),
          database: configService.get<string>('database.name'),
          autoLoadModels: true,
          synchronize: false,
          logging: env === 'development' ? console.log : false,
          pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000,
          },
          dialectOptions: isSsl
            ? {
                ssl: {
                  require: true,
                  rejectUnauthorized: false,
                },
              }
            : {},
        };
      },
    }),
  ],
})
export class DatabaseModule {}
