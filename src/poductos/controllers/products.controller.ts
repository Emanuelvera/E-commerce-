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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  Query,
} from '@nestjs/common';
import {
  CreateProductDTO,
  FilterProductsDTO,
  UpdateProductDTO,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
} from 'src/poductos/dtos/products.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ProductsService } from '../services/products.service';
import { MongoIdPipe } from 'src/common/mongoid.pipe';

@ApiTags('Productos')
@Controller('productos')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @ApiOperation({ summary: 'Obtener lista de productos.' })
  @Get()
  getProducts(@Query() params: FilterProductsDTO) {
    return this.productsService.findAll(params);
  }

  @ApiOperation({ summary: 'Obtener un producto.' })
  @Get(':productId')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('productId') productId: string) {
    return this.productsService.findOne(productId);
  }

  @ApiOperation({ summary: 'Crear un producto nuevo' })
  @Post()
  create(@Body() payload: CreateProductDTO) {
    return this.productsService.create(payload);
  }

  @Put(':id')
  update(
    @Param('id', MongoIdPipe) id: string,
    @Body() payload: UpdateProductDTO,
  ) {
    return this.productsService.update(id, payload);
  }

  @ApiOperation({ summary: 'Eliminar un producto.' })
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.productsService.remove(id);
  }
}
