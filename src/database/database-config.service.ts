/*import { Injectable } from '@nestjs/common';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { any } from 'joi';

@Injectable()
export class DatabaseConfigService implements TypeOrmOptionsFactory {
  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'postgres',
      host: 'ep-steep-glade-a4h1sib2.us-east-1.aws.neon.tech',
      port: 5432,
      username: 'neondb_owner',
      password: '6jHCIlqKuxn7',
      database: 'Roulette',
      entities: [any],
      synchronize: true,
      ssl: {
        rejectUnauthorized: false,
      },
      extra: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    };
  }
}
*/
