import { Injectable } from '@nestjs/common';
import { Order } from '../entities/pedido.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
/*import { Pedido } from '../entities/pedido.entity';
import { Operator } from '../entities/Operator.entity';
import { AnyARecord } from 'dns';*/

@Injectable()
export class OrdersService {
  constructor(@InjectRepository(Order) private orderRepo: Repository<Order>) {}

  //constructor(private readonly pedidosService: OrdersService) {}

  findAll() {
    return this.orderRepo.find();
  }

  /*findOne(id: number) {
    const pedido = this.pedidos.find((item) => item.id === id);
    if (!pedido) {
      throw new NotFoundException(`El Operator con id: #${id} no existe`);
    }
    return this.pedidos;
  }*/
}

