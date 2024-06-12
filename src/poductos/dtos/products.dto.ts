import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsUrl,
  IsPositive,
  Min,
  ValidateIf,
  IsOptional,
  ValidateNested,
  IsMongoId,
  IsArray,
} from 'class-validator';
import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { CreateCategoriesDTO } from './categories.dto';
import { Type } from 'class-transformer';
import { CreateSubDocDto } from './sub-doc.dto';

export class CreateProductDTO {
  @ApiProperty({ description: 'Nombre del producto' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty({ description: 'Descripcion del producto' })
  @IsString()
  @IsNotEmpty()
  readonly descripcion: string;

  @ApiProperty({ description: 'Precio del producto' })
  @IsNumber()
  @IsNotEmpty()
  //@isPositive()
  readonly precio: number;

  @ApiProperty({ description: 'Stock del producto' })
  @IsNumber()
  @IsNotEmpty()
  //@isPositive()
  readonly stock: number;

  @ApiProperty({ description: 'Origen del producto' })
  @IsString()
  @IsNotEmpty()
  readonly origen: string;

  @ApiProperty({ description: 'Imagen del producto' })
  @IsUrl()
  readonly imagen: string;

  @IsNotEmpty()
  @ValidateNested() // valida DTO embebidos
  @ApiProperty()
  readonly category: CreateCategoriesDTO;

  @IsNotEmpty()
  @IsMongoId()
  readonly manufacturer: string;

  @IsNotEmpty()
  @ValidateNested()
  readonly subDoc: CreateSubDocDto;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSubDocDto)
  readonly subDocs: CreateSubDocDto[];
}

export class UpdateProductDTO extends PartialType(
  OmitType(CreateProductDTO, ['nombre']), // nombre es lo unico que no podemos modificar
) {}

export class FilterProductsDTO {
  @ApiProperty({ required: false, description: 'Límite de resultados' })
  @IsOptional()
  @IsPositive()
  limit: number;

  @ApiProperty({ required: false, description: 'Desplazamiento de resultados' })
  @IsOptional()
  @Min(0)
  offset: number;

  @ApiProperty({ required: false, description: 'Precio mínimo' })
  @IsOptional()
  @Min(0)
  precioMinimo: number;

  @ApiProperty({ required: false, description: 'Precio máximo' })
  @ValidateIf((params) => params.precioMinimo !== undefined)
  @IsPositive()
  precioMaximo: number;

  @ApiProperty({ required: false, description: 'Parámetro de búsqueda' })
  @IsOptional()
  @IsString()
  parameter: string;
}
