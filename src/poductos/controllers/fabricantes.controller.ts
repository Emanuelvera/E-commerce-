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
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FabricantesService } from '../services/fabricantes.service';
import { CreateFabricantesDTO } from '../dtos/fabricantes.dto';

@ApiTags('Fabricantes')
@Controller('fabricantes')
export class FabricantesController {
  constructor(private manufacturersService: FabricantesService) {}

  @ApiOperation({ summary: 'Obtener lista de fabricantes.' })
  @Get()
  getManufacturer() {
    return this.manufacturersService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un fabricante.' })
  @Get(':idManufacturer')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idManufacturer', ParseIntPipe) idProduct: number) {
    return this.manufacturersService.findOne(idProduct);
  }

  @ApiOperation({ summary: 'Crear un fabricante nuevo' })
  @Post()
  create(@Body() payload: CreateFabricantesDTO) {
    //return {
    // message: 'Nuevo producto!',
    // payload,
    //};
    return this.manufacturersService.create(payload);
  }

  @ApiOperation({ summary: 'Eliminar un fabricante.' })
  @Delete(':idManufacturer')
  delete(@Param('idManufacturer', ParseIntPipe) idProduct: number) {
    return this.manufacturersService.remove(idProduct);
  }
}
