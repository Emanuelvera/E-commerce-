import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './poductos/productos.module';
import { OperadoresModule } from './operadores/operadores.module';
import { lastValueFrom } from 'rxjs';
import { HttpModule, HttpService } from '@nestjs/axios';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';
import { environments } from 'src/enviroments';
import config from 'src/config';

import * as Joi from 'joi';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './poductos/entities/producto.entity';
import { CategoriesService } from './poductos/services/categorias.service';
import { Category } from './poductos/entities/categoria.entity';

const APIKEY = 'DEV-123';
const APIKEYPROD = 'PROD-123';

@Module({
  imports: [
    TypeOrmModule.forFeature([Product, Category]),
    ConfigModule.forRoot({
      envFilePath: environments[process.env.NODE_ENV] || '.env',
      load: [config], // lee el archivo de tipado
      isGlobal: true,
      validationSchema: Joi.object({
        APIKEY: Joi.number().required(),
        DB_NAME: Joi.string().required(),
        DB_PORT: Joi.number().required(),
      }),
    }),
    ProductsModule,
    OperadoresModule,
    HttpModule,
    DatabaseModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: 'APIKEY',
      useValue: process.env.NODE_ENV === 'prod' ? APIKEYPROD : APIKEY,
    },
    {
      provide: 'TAREA_ASINC',
      useFactory: async (http: HttpService) => {
        const req = http.get('http://jsonplaceholder.typicode.com/posts');
        const tarea = await lastValueFrom(req);
        return tarea.data;
      },
      inject: [HttpService],
    },
    CategoriesService,
  ],
})
export class AppModule {}
