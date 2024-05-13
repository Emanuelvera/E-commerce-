import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateCompradoresDTO {
  @ApiProperty({ description: 'Id del comprador' })
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @ApiProperty({ description: 'Nombre del comprador' })
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @ApiProperty({ description: 'Apellido del comprador' })
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly apellido: string;

  @ApiProperty({ description: 'Telefono del comprador' })
  @IsNumber()
  @IsNotEmpty()
  //@isPositive()
  readonly telefono: number;
}

export class UpdateCompradoresDTO extends PartialType(
  OmitType(CreateCompradoresDTO, ['id']), // nombre es lo unico que no podemos modificar
) {}
