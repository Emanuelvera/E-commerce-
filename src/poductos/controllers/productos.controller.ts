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
import { ProductsService } from '../services/productos.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Productos')
@Controller('productos')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @ApiOperation({ summary: 'Obtener lista de productos.' })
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

  @ApiOperation({ summary: 'Obtener un producto.' })
  @Get(':idProduct')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idProduct', ParseIntPipe) idProduct: number) {
    return this.productsService.findOne(idProduct);
  }

  @ApiOperation({ summary: 'Crear un producto nuevo' })
  @Post()
  create(@Body() payload: CreateProductDTO) {
    //return {
    // message: 'Nuevo producto!',
    // payload,
    //};
    return this.productsService.create(payload);
  }

  @ApiOperation({ summary: 'Modificar un producto' })
  @Put(':idProduct')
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
  }

  @ApiOperation({ summary: 'Eliminar un producto.' })
  @Delete(':idProduct')
  delete(@Param('idProduct', ParseIntPipe) idProduct: number) {
    return this.productsService.remove(idProduct);
  }
}

