import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import {
  IsArray,
  IsDate,
  IsMongoId,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreateOrdersDTO {
  @ApiProperty()
  @IsDate()
  @IsNotEmpty()
  readonly date: Date;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @IsMongoId()
  readonly buyer: string;

  @ApiProperty()
  @IsArray()
  @IsNotEmpty()
  readonly products: string[];
}

export class AddProductsToOrderDto {
  @IsArray()
  @IsNotEmpty()
  readonly productsIds: string[];
}

export class UpdateOrdersDTO extends PartialType(
  OmitType(CreateOrdersDTO, ['products']), // nombre es lo unico que no podemos modificar
) {}
