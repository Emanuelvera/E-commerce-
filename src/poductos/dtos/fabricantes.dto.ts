import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsUrl,
  IsEmail,
  //isPositive,
} from 'class-validator';
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';

export class CreateFabricantesDTO {
  @ApiProperty({ description: 'Id del fabricante' })
  @IsNumber()
  @IsNotEmpty()
  readonly id: string;

  @ApiProperty({ description: 'Nombre del fabricante' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty({ description: 'Direccion del fabricante' })
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly direccion: number;

  @ApiProperty({ description: 'Email del fabricante' })
  @IsEmail()
  @IsNotEmpty()
  //@isPositive()
  readonly email: number;

  @ApiProperty({ description: 'Imagen del fabricante' })
  @IsUrl()
  @IsNotEmpty()
  readonly imagen: string;
}

export class UpdateFabricantesDTO extends PartialType(
  OmitType(CreateFabricantesDTO, ['nombre']), // nombre es lo unico que no podemos modificar
) {}
