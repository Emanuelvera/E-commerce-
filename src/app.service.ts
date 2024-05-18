import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import config from './config';
import { Client } from 'pg';

@Injectable()
export class AppService {
  constructor(
    @Inject('TAREA_ASINC') private tarea: any[],
    @Inject(config.KEY) private configServ: ConfigType<typeof config>, //inyactamos el tipado
    @Inject('PG') private clientPg: Client,
  ) {}

  getHello(): string {
    const apiKey = this.configServ.apiKey;
    const dbname = this.configServ.database.name;
    const dbport = this.configServ.database.port;
    return `La llave de la aplicacion es: ${apiKey} y el nombre de la base de datos es: ${dbname} puerto:${dbport}`;
  }

  getUseFactory(): string {
    console.log(this.tarea);
    return `Realizando una tarea asincrona de ejemplo`;
  }

  getTareas() {
    return new Promise((resolve, reject) => {
      this.clientPg.query('SELECT * FROM tareas', (err, res) => {
        if (err) {
          reject(err);
        }
        resolve(res.rows);
      });
    });
  }

  /*getHello(): string {
    if (process.env.NODE_ENV === 'prod') {
      return `La llave de la Aplicacion es PROD-123`;
    }
    return `La llave de la Aplicacion es DEV-123`;
  }*/
}
