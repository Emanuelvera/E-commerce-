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
import { BuyersService } from '../services/buyers.service';
import { CreateBuyersDTO, UpdateBuyersDTO } from '../dtos/buyers.dto';
import { MongoIdPipe } from 'src/common/mongoid.pipe';

@ApiTags('Compradores')
@Controller('compradores')
export class BuyersController {
  constructor(private buyersService: BuyersService) {}

  @ApiOperation({ summary: 'Obtener lista de compradores.' })
  @Get()
  getBuyers() {
    return this.buyersService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un producto.' })
  @Get(':productId')
  @HttpCode(HttpStatus.ACCEPTED)
  getOne(@Param('productId') productId: string) {
    return this.buyersService.findOne(productId);
  }

  @ApiOperation({ summary: 'Crear un fabricante nuevo' })
  @Post()
  create(@Body() payload: CreateBuyersDTO) {
    return this.buyersService.create(payload);
  }

  @Put(':id')
  update(
    @Param('id', MongoIdPipe) id: string,
    @Body() payload: UpdateBuyersDTO,
  ) {
    return this.buyersService.update(id, payload);
  }

  @ApiOperation({ summary: 'Eliminar un producto.' })
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.buyersService.remove(id);
  }
}
