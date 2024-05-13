import { Injectable, NotFoundException } from '@nestjs/common';
import { Operador } from '../entities/operador.entity';
import { Pedido } from '../entities/pedido.entity';
import { ProductosService } from 'src/poductos/services/productos.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OperadoresService {
  constructor(
    private productsService: ProductosService,
    //@Inject('APIKEY') private apiKey: string,
    private configService: ConfigService,
  ) {}

  private idCont = 1;
  private operadores: Operador[] = [
    {
      id: 1,
      email: 'ema@ema.com',
      password: '123456',
      role: 'provider',
    },
  ];

  findAll() {
    const apiKey = this.configService.get('APIKEY');
    const dbname = this.configService.get('DB_NAME');
    console.log(apiKey, dbname);
    return this.operadores;
  }

  findOne(id: number) {
    const operador = this.operadores.find((item) => item.id === id);
    if (!operador) {
      throw new NotFoundException(`El operador con id: #${id} no existe`);
    }
    return operador;
  }

  create(payload: any) {
    this.idCont = this.idCont + 1;
    const newOperator = {
      id: this.idCont,
      ...payload,
    };
    this.operadores.push(newOperator);
    return newOperator;
  }

  getOrderByUser(id: number): Pedido {
    const operador = this.findOne(id);
    return {
      date: new Date(),
      operador,
      products: this.productsService.findAll(), // Usa productosService en lugar de productsService
    };
  }
}
