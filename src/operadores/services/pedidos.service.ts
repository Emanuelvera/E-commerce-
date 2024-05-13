import { Injectable } from '@nestjs/common';
/*import { Pedido } from '../entities/pedido.entity';
import { Operador } from '../entities/operador.entity';
import { AnyARecord } from 'dns';*/

@Injectable()
export class PedidosService {
  private idCont = 1;
  private pedidos: any;

  //constructor(private readonly pedidosService: PedidosService) {}

  findAll() {
    return this.pedidos;
  }

  /*findOne(id: number) {
    const pedido = this.pedidos.find((item) => item.id === id);
    if (!pedido) {
      throw new NotFoundException(`El operador con id: #${id} no existe`);
    }
    return this.pedidos;
  }*/
}
