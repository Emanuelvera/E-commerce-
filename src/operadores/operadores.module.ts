import { Module } from '@nestjs/common';
import { BuyersController } from './controllers/compradores.controller';
import { OpertorsController } from './controllers/operadores.controller';
import { PedidosController } from './controllers/pedidos.controller';
import { BuyersService } from './services/compradores.service';
import { OrdersService } from './services/pedidos.service';
import { OperatorsService } from './services/operadores.service';
import { ProductsService } from 'src/poductos/services/productos.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Operator } from './entities/operador.entity';
import { Buyer } from './entities/comprador.entity';
import { Order } from './entities/pedido.entity';
import { Product } from 'src/poductos/entities/producto.entity';
import { ManufacturersService } from 'src/poductos/services/fabricantes.service';
import { Manufacturer } from 'src/poductos/entities/fabricante.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Operator, Buyer, Order, Product, Manufacturer]),
  ],
  controllers: [OpertorsController, BuyersController, PedidosController],
  providers: [
    OperatorsService,
    BuyersService,
    OrdersService,
    ProductsService,
    ManufacturersService,
  ],
  exports: [OperatorsService],
})
export class OperadoresModule {}
