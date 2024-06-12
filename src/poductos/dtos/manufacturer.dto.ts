import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsUrl,
  IsEmail,
  //isPositive,
} from 'class-validator';
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';

export class CreateManufacturerDTO {
  @ApiProperty({ description: 'Id del Manufacturer' })
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @ApiProperty({ description: 'Nombre del Manufacturer' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty({ description: 'Direccion del Manufacturer' })
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly direccion: string;

  @ApiProperty({ description: 'Email del Manufacturer' })
  @IsEmail()
  @IsNotEmpty()
  //@isPositive()
  readonly email: string;

  @ApiProperty({ description: 'Imagen del Manufacturer' })
  @IsUrl()
  @IsNotEmpty()
  readonly imagen: string;

  @ApiProperty({ description: 'Relacion con Productos' })
  @IsNotEmpty()
  readonly manufacturerId: number;
}

export class UpdateManufacturerDTO extends PartialType(
  OmitType(CreateManufacturerDTO, ['nombre']), // nombre es lo unico que no podemos modificar
) {}
