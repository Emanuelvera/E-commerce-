import { Injectable } from '@nestjs/common';
import { ProductosService } from 'src/poductos/services/productos.service';
import { Operador } from '../entities/operador.entity';
import { Pedido } from '../entities/pedido.entity';

@Injectable()
export class OperadoresService {
  operadores: Operador[] = [
    {
      id: 1,
      email: 'ema@ema.com',
      password: '123456',
      role: 'provider',
    },
  ];

  constructor(private productsService: ProductosService) {}

  findAll() {
    return this.operadores;
  }

  findOne(id: number) {
    return this.operadores.find((x) => x.id === id);
  }

  getOrderByUser(id: number): Pedido {
    const operador = this.findOne(id);
    return {
      date: new Date(),
      operador,
      products: this.productsService.findAll(),
    };
  }
}
