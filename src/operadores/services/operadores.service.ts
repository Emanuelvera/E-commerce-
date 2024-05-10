import { Injectable, NotFoundException } from '@nestjs/common';
import { Operador } from '../entities/operador.entity';
import { Pedido } from '../entities/pedido.entity';
import { ProductosService } from 'src/poductos/services/productos.service';

@Injectable()
export class OperadoresService {
  private idCont = 1;
  private operadores: Operador[] = [
    {
      id: 1,
      email: 'ema@ema.com',
      password: '123456',
      role: 'provider',
    },
  ];

  constructor(private readonly productsService: ProductosService) {}

  findAll() {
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
