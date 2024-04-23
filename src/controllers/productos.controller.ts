import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('productos')
export class ProductosController {
  @Get('filter')
  getProductFilter() {
    return {
      message: `Yo soy un filter - NO Estoy Bloqueado`,
    };
  }

  @Get(':idProduct')
  getProducto2(@Param('idProduct') idProduct: string): string {
    return `El identificador del producto es: ${idProduct}`;
  }

  @Get(':idProduct')
  getProducto1(@Param() params: any): string {
    return `El identificador del producto es: ${params.idProduct}`;
  }

  @Post()
  create(@Body() payload: any) {
    return {
      message: 'Nuevo producto',
      payload,
    };
  }

  @Put('product/:idProduct')
  updateProducto(@Param('idProduct') idProduct: string, @Body() body: any) {
    return {
      idProduct: idProduct,
      nombre: body.nombre,
      precio: body.precio,
    };
  }

  @Delete(':idProduct')
  deleteProducto(@Param('idProduct') idProduct: string): any {
    return {
      idProduct: idProduct,
      delete: true,
      count: 1,
    };
  }
}
