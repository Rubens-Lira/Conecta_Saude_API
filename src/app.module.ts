import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './config/database/database.module.js';
import configuration from './config/configuration.js';
import Joi from 'joi';
import { ConfigModule } from '@nestjs/config';
import { PersonController } from './modules/person/presentation/controllers/person.controller.js';
import { PersonModule } from './modules/person/person.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`.env.${process.env.NODE_ENV || 'development'}`, '.env'],
      load: [configuration],
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test')
          .default('development'),
        PORT: Joi.number().default(3000),
        DB_HOST: Joi.string().required(),
        DB_PORT: Joi.number().default(5432),
        DB_USER: Joi.string().required(),
        DB_PASS: Joi.string().required(),
        DB_NAME: Joi.string().required(),
        DB_SSL: Joi.boolean().default(false),
      }),
    }),
    DatabaseModule,
    PersonModule
  ],
  controllers: [AppController, PersonController],
  providers: [AppService],
})
export class AppModule {}
