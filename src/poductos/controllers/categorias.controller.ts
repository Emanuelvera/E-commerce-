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
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateCategoryDTO } from '../dtos/categorias.dto';
import { CategoriesService } from '../services/categorias.service';

@ApiTags('Categorias')
@Controller('categorias')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @ApiOperation({ summary: 'Obtener lista de categorias.' })
  @Get()
  getProducts(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('limit') limit = 100,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('offset') offset = 0,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('brand') brand = '',
  ) {
    return this.categoriesService.findAll();
  }

  @ApiOperation({ summary: 'Obtener una categoria.' })
  @Get(':idCategory')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idCategory', ParseIntPipe) idCategory: number) {
    return this.categoriesService.findOne(idCategory);
  }

  @ApiOperation({ summary: 'Crear una categoria nueva' })
  @Post()
  create(@Body() payload: CreateCategoryDTO) {
    //return {
    // message: 'Nuevo producto!',
    // payload,
    //};
    return this.categoriesService.create(payload);
  }

  @ApiOperation({ summary: 'Eliminar una categoria.' })
  @Delete(':idCategory')
  delete(@Param('idCategory', ParseIntPipe) idCategory: number) {
    return this.categoriesService.remove(idCategory);
  }
}
