import { Module } from '@nestjs/common';
import { OperatorsController } from './controllers/operators.controller';
import { BuyersService } from './services/buyers.service';
import { OperatorsService } from './services/operators.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Buyer, BuyerSchema } from './entities/buyer.entity';
import { BuyersController } from './controllers/buyers.controller';
import { ProductModule } from 'src/poductos/products.module';
import { OrdersService } from './services/orders.service';
import { OrdersController } from './controllers/orders.controller';
import { Operator, OperatorSchema } from './entities/operator.entity';
import { Order, OrderSchema } from './entities/order.entity';

@Module({
  imports: [
    ProductModule,
    MongooseModule.forFeature([
      {
        name: Buyer.name,
        schema: BuyerSchema,
      },
      {
        name: Operator.name,
        schema: OperatorSchema,
      },
      {
        name: Order.name,
        schema: OrderSchema,
      },
    ]),
  ],
  controllers: [OperatorsController, BuyersController, OrdersController],
  providers: [OperatorsService, BuyersService, OrdersService],
  exports: [OperatorsService],
})
export class OperadoresModule {}
