import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CategoriasService } from '../services/categorias.service';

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
}
