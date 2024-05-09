import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  Put,
  Query,
} from '@nestjs/common';
import {
  CreateProductDTO,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  UpdateProductDTO,
} from 'src/poductos/dtos/productos.dto';
import { ProductosService } from '../services/productos.service';

@Controller('productos')
export class ProductosController {
  constructor(private productsService: ProductosService) {}

  @Get()
  getProducts(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('limit') limit = 100,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('offset') offset = 0,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('brand') brand = '',
  ) {
    return this.productsService.findAll();
  }

  @Get(':idProduct')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idProduct', ParseIntPipe) idProduct: number) {
    return this.productsService.findOne(idProduct);
  }

  @Post() // Decorador para insertar registros
  create(@Body() payload: CreateProductDTO) {
    //return {
    // message: 'Nuevo producto!',
    // payload,
    //};
    return this.productsService.create(payload);
  }

  /*@Put(':idProduct')
  update(
    @Param('idProduct') idProduct: string,
    @Body() payload: UpdateProductDTO,
  ) {
    //return {
    // idProduct: idProduct,
    // nombre: payload.nombre,
    // precio: payload.precio,
    //};
    return this.productsService.update(+idProduct, payload);
  }*/

  @Delete(':idProduct')
  delete(@Param('idProduct', ParseIntPipe) idProduct: number) {
    return this.productsService.remove(idProduct);
  }
}
