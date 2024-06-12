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
  Query,
} from '@nestjs/common';
import { CreateOperatorDTO, UpdateOperatorDTO } from '../dtos/operadores.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { OperatorsService } from '../services/operadores.service';

@ApiTags('Operadores')
@Controller('operadores')
export class OpertorsController {
  constructor(private operatorsService: OperatorsService) {}

  @ApiOperation({ summary: 'Obtener lista de operadores.' })
  @Get()
  getProducts(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('limit') limit = 100,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('offset') offset = 0,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Query('brand') brand = '',
  ) {
    return this.operatorsService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un operador.' })
  @Get(':idOperator')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idOperator', ParseIntPipe) idOperator: number) {
    return this.operatorsService.findOne(idOperator);
  }

  /*  @Get('/Order/:idOperator')
  @HttpCode(HttpStatus.ACCEPTED)
  getOrder(@Param('idOperator', ParseIntPipe) idOperator: number) {
    return this.operatorsService.getOrderByUser(idOperator);
  }*/

  @ApiOperation({ summary: 'Crear un producto operador' })
  @Post()
  create(@Body() payload: CreateOperatorDTO) {
    return this.operatorsService.create(payload);
  }

  @ApiOperation({ summary: 'Modificar un operador' })
  @Put(':idOperator')
  update(
    @Param('idOperator') idOperator: string,
    @Body() payload: UpdateOperatorDTO,
  ) {
    return this.operatorsService.update(+idOperator, payload);
  }

  @ApiOperation({ summary: 'Eliminar un operador.' })
  @Delete(':idOperator')
  delete(@Param('idOperator', ParseIntPipe) idOperator: number) {
    return this.operatorsService.remove(idOperator);
  }
}

