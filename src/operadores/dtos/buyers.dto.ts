// buyers.dto.ts
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class AddressDTO {
  @ApiProperty({ description: 'Calle' })
  @IsString()
  @IsNotEmpty()
  calle: string;

  @ApiProperty({ description: 'Número' })
  @IsNumber()
  @IsNotEmpty()
  numero: number;

  @ApiProperty({ description: 'Ciudad' })
  @IsString()
  @IsNotEmpty()
  ciudad: string;
}

export class CreateBuyersDTO {
  @ApiProperty({ description: 'Nombre del comprador' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty({ description: 'Apellido del comprador' })
  @IsString()
  @IsNotEmpty()
  readonly apellido: string;

  @ApiProperty({ description: 'Teléfono del comprador' })
  @IsNumber()
  @IsNotEmpty()
  readonly telefono: number;

  @ApiProperty({ description: 'Direcciones del comprador', type: [AddressDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AddressDTO)
  readonly direcciones: AddressDTO[];
}

export class UpdateBuyersDTO extends PartialType(
  OmitType(CreateBuyersDTO, ['nombre']), // nombre es lo unico que no podemos modificar
) {}
