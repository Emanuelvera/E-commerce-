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
import { ManufacturersService } from '../services/fabricantes.service';
import { CreateManufacturerDTO } from '../dtos/fabricantes.dto';

@ApiTags('Fabricantes')
@Controller('fabricantes')
export class ManufacturerController {
  constructor(private manufacturersService: ManufacturersService) {}

  @ApiOperation({ summary: 'Obtener lista de Fabricante.' })
  @Get()
  getManufacturer() {
    return this.manufacturersService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un Fabricante.' })
  @Get(':idManufacturer')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idManufacturer', ParseIntPipe) idProduct: number) {
    return this.manufacturersService.findOne(idProduct);
  }

  @ApiOperation({ summary: 'Crear un Fabricante nuevo' })
  @Post()
  create(@Body() payload: CreateManufacturerDTO) {
    //return {
    // message: 'Nuevo producto!',
    // payload,
    //};
    return this.manufacturersService.create(payload);
  }

  @ApiOperation({ summary: 'Eliminar un Fabricante.' })
  @Delete(':idManufacturer')
  delete(@Param('idManufacturer', ParseIntPipe) idProduct: number) {
    return this.manufacturersService.remove(idProduct);
  }
}
