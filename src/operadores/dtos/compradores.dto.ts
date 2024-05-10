import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateCompradoresDTO {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly apellido: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  //@isPositive()
  readonly telefono: string;
}

export class UpdateCompradoresDTO extends PartialType(
  OmitType(CreateCompradoresDTO, ['id']), // nombre es lo unico que no podemos modificar
) {}
