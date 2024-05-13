import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  constructor(
    @Inject('APIKEY') private apiKey: string,
    @Inject('TAREA_ASINC') private tarea: any[],
  ) {}

  getHello(): string {
    return `La llave de la aplicacion es: ${this.apiKey} `;
  }

  getUseFactory(): string {
    console.log(this.tarea);
    return `Realizando una tarea asincrona de ejemplo`;
  }

  /*getHello(): string {
    if (process.env.NODE_ENV === 'prod') {
      return `La llave de la Aplicacion es PROD-123`;
    }
    return `La llave de la Aplicacion es DEV-123`;
  }*/
}
