import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Fabricantes')
@Controller('fabricantes')
export class ManufacturersController {
  @Get(':nombre/productos/:productId')
  getCategory(
    @Param('productId') productId: string,
    @Param('nombre') nombre: string,
  ) {
    return {
      message: `El ID del producto es ${productId} del fabricante ${nombre} `,
    };
  }

  @Get(':nombre/productos/:productId')
  getProducts(
    @Query('id') id = 1,
    @Query('nombre') nombre = 'ACME',
    @Query('origen') origen: string,
  ) {
    return {
      message: `El fabricante con ID: ${id}, y nombre => ${nombre}. Su procedencia es ${origen} `,
    };
  }

  @Post()
  create(@Body() payload: any) {
    return {
      message: 'Nuevo fabricante',
      payload,
    };
  }
}
