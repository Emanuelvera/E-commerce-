import { Module } from '@nestjs/common';
import { CompradoresController } from './controllers/compradores.controller';
import { OperadoresController } from './controllers/operadores.controller';
import { PedidosController } from './controllers/pedidos.controller';
import { CompradoresService } from './services/compradores.service';
import { PedidosService } from './services/pedidos.service';
import { OperadoresService } from './services/operadores.service';
import { ProductosService } from 'src/poductos/services/productos.service';

@Module({
  controllers: [OperadoresController, CompradoresController, PedidosController],
  providers: [
    OperadoresService,
    CompradoresService,
    PedidosService,
    ProductosService,
  ],
  exports: [OperadoresService],
})
export class OperadoresModule {}
