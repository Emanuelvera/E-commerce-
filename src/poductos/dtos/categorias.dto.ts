import {
  IsNotEmpty,
  IsString,
  IsNumber,
  //isPositive,
} from 'class-validator';
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';

export class CreateCategoriasDTO {
  @ApiProperty({ description: 'Id de la categoria' })
  @IsNumber()
  @IsNotEmpty()
  readonly id: string;

  @ApiProperty({ description: 'Nombre de la categoria' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;
}

export class UpdateCateoriasDTO extends PartialType(
  OmitType(CreateCategoriasDTO, ['nombre']), // nombre es lo unico que no podemos modificar
) {}
