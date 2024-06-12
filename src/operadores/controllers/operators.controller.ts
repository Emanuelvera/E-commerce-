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
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { OperatorsService } from '../services/operators.service';
import { CreateOperatorsDTO, UpdateOperatorsDTO } from '../dtos/operators.dto';
import { MongoIdPipe } from 'src/common/mongoid.pipe';

@ApiTags('Operadores')
@Controller('operadores')
export class OperatorsController {
  constructor(private operatorsService: OperatorsService) {}

  @ApiOperation({ summary: 'Obtener lista de operadores.' })
  @Get()
  getOperators() {
    return this.operatorsService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un operador.' })
  @Get(':operatorId')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('operatorId') operatorId: string) {
    return this.operatorsService.findOne(operatorId);
  }

  @ApiOperation({ summary: 'Crear un operador nuevo' })
  @Post()
  create(@Body() payload: CreateOperatorsDTO) {
    return this.operatorsService.create(payload);
  }

  @Put(':id')
  update(
    @Param('id', MongoIdPipe) id: string,
    @Body() payload: UpdateOperatorsDTO,
  ) {
    return this.operatorsService.update(id, payload);
  }

  @ApiOperation({ summary: 'Eliminar un operador.' })
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.operatorsService.remove(id);
  }
}
