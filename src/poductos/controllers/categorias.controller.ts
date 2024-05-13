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
import { CategoriasService } from '../services/categorias.service';
import { CreateCategoriasDTO } from '../dtos/categorias.dto';

@ApiTags('Categorias')
@Controller('categorias')
export class CategoriasController {
  constructor(private categoriasService: CategoriasService) {}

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
    return this.categoriasService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un producto.' })
  @Get(':idCategory')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idCategory', ParseIntPipe) idCategory: number) {
    return this.categoriasService.findOne(idCategory);
  }

  @ApiOperation({ summary: 'Crear una categoria nueva' })
  @Post()
  create(@Body() payload: CreateCategoriasDTO) {
    //return {
    // message: 'Nuevo producto!',
    // payload,
    //};
    return this.categoriasService.create(payload);
  }

  @ApiOperation({ summary: 'Eliminar una categoria.' })
  @Delete(':idCategory')
  delete(@Param('idCategory', ParseIntPipe) idCategory: number) {
    return this.categoriasService.remove(idCategory);
  }
}
