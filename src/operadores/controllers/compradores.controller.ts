import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CompradoresService } from '../services/compradores.service';

@ApiTags('Compradores')
@Controller('compradores')
export class CompradoresController {
  constructor(private compradoresService: CompradoresService) {}

  @Get()
  getProducts() {
    return this.compradoresService.findAll();
  }

  @Get(':idComprador')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('idComprador', ParseIntPipe) idComprador: number) {
    return this.compradoresService.findOne(idComprador);
  }
}
