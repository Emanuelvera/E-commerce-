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
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { BuyersService } from '../services/compradores.service';
import { CreateBuyerDTO, UpdateBuyerDTO } from '../dtos/compradores.dto';

@ApiTags('Compradores')
@Controller('compradores')
export class BuyersController {
  constructor(private buyersService: BuyersService) {}

  @ApiOperation({ summary: 'Obtener lista de compradores.' })
  @Get()
  getProducts() {
    return this.buyersService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un comprador.' })
  @Get(':idComprador')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idComprador', ParseIntPipe) idComprador: number) {
    return this.buyersService.findOne(idComprador);
  }

  @ApiOperation({ summary: 'Crear un producto operador' })
  @Post()
  create(@Body() payload: CreateBuyerDTO) {
    return this.buyersService.create(payload);
  }

  @ApiOperation({ summary: 'Modificar un operador' })
  @Put(':idComprador')
  update(
    @Param('idComprador') idOperator: string,
    @Body() payload: UpdateBuyerDTO,
  ) {
    return this.buyersService.update(+idOperator, payload);
  }

  @ApiOperation({ summary: 'Eliminar un operador.' })
  @Delete(':idComprador')
  delete(@Param('idComprador', ParseIntPipe) idComprador: number) {
    return this.buyersService.remove(idComprador);
  }
}

