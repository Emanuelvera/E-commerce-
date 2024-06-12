import {
  IsNotEmpty,
  IsString,
  IsNumber,
  //isPositive,
} from 'class-validator';
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';

export class CreateCategoryDTO {
  @ApiProperty({ description: 'Id de la categoria' })
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @ApiProperty({ description: 'Nombre de la categoria' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;
}

export class UpdateCategoryDTO extends PartialType(
  OmitType(CreateCategoryDTO, ['nombre']), // nombre es lo unico que no podemos modificar
) {}

