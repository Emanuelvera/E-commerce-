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
import { Manufacturer } from 'src/poductos/entities/fabricante.entity';
import { CategoriesService } from 'src/poductos/services/categorias.service';
import { CategoriesController } from 'src/poductos/controllers/categorias.controller';
import { Category } from 'src/poductos/entities/categoria.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Operator,
      Buyer,
      Order,
      Product,
      Manufacturer,
      Category,
    ]),
  ],
  controllers: [
    OpertorsController,
    BuyersController,
    PedidosController,
    CategoriesController,
  ],
  providers: [
    OperatorsService,
    BuyersService,
    OrdersService,
    ProductsService,
    CategoriesService,
  ],
  exports: [OperatorsService],
})
export class OperadoresModule {}
