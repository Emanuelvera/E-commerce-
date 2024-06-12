import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { OrdersService } from '../services/orders.service';
import {
  AddProductsToOrderDto,
  CreateOrdersDTO,
  UpdateOrdersDTO,
} from '../dtos/orders.dto';
import { MongoIdPipe } from 'src/common/mongoid.pipe';

@ApiTags('Pedidos')
@Controller('pedidos')
export class OrdersController {
  constructor(private orderService: OrdersService) {}

  @ApiOperation({ summary: 'Obtener lista de operadores.' })
  @Get()
  getBuyers() {
    return this.orderService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un producto.' })
  @Get(':orderId')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('orderId') orderId: string) {
    return this.orderService.findOne(orderId);
  }

  @ApiOperation({ summary: 'Crear un pedido nuevo' })
  @Post()
  create(@Body() payload: CreateOrdersDTO) {
    return this.orderService.create(payload);
  }

  @Put(':id')
  update(
    @Param('id', MongoIdPipe) id: string,
    @Body() payload: UpdateOrdersDTO,
  ) {
    return this.orderService.update(id, payload);
  }

  @Put(':id/productos')
  addProducts(@Param('id') id: string, @Body() payload: AddProductsToOrderDto) {
    return this.orderService.addProducts(id, payload.productsIds);
  }

  @ApiOperation({ summary: 'Eliminar un producto.' })
  @Delete(':id/producto/:productId')
  removeProduct(
    @Param('id') id: string,
    @Param('productId') productId: string,
  ) {
    return this.orderService.removeProduct(id, productId);
  }

  @ApiOperation({ summary: 'Eliminar un producto.' })
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.orderService.remove(id);
  }
}
