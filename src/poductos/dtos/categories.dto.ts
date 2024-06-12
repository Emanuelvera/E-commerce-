import {
  IsNotEmpty,
  IsString,
  IsUrl,
  ValidateNested,
  //isPositive,
} from 'class-validator';
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';

export class CreateCategoriesDTO {
  @ApiProperty({ description: 'Nombre de la categoria' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty({ description: 'Nombre de la categoria' })
  @IsUrl()
  @IsNotEmpty()
  readonly imagen: string;

  @IsNotEmpty()
  @ValidateNested() // valida DTO embebidos
  @ApiProperty()
  readonly category: CreateCategoriesDTO;
}

export class UpdateCateoriesDTO extends PartialType(
  OmitType(CreateCategoriesDTO, ['nombre']), // nombre es lo unico que no podemos modificar
) {}
