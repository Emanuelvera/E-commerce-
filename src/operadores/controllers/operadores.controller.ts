import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { OperadoresService } from '../services/operadores.service';
import { CreateOperadorDTO } from '../dtos/operadores.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Operadores')
@Controller('operadores')
export class OperadoresController {
  constructor(private operadoresService: OperadoresService) {}

  /* @Get(':id/pedidos')
  getOrders(@Param('id', ParseIntPipe) id: number) {
    return this.operadoresService.getOrderByUser(id);
  }*/
  @Get()
  getProducts(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('limit') limit = 100,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('offset') offset = 0,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('brand') brand = '',
  ) {
    return this.operadoresService.findAll();
  }

  @Get(':idProduct')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idProduct', ParseIntPipe) idProduct: number) {
    return this.operadoresService.findOne(idProduct);
  }

  @Get('/Order/:idProduct')
  @HttpCode(HttpStatus.ACCEPTED)
  getOrder(@Param('idProduct', ParseIntPipe) idProduct: number) {
    return this.operadoresService.getOrderByUser(idProduct);
  }

  @Post() // Decorador para insertar registros
  create(@Body() payload: CreateOperadorDTO) {
    //return {
    // message: 'Nuevo producto!',
    // payload,
    //};
    return this.operadoresService.create(payload);
  }
}
