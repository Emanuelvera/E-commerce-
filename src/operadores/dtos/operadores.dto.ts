import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateOperatorDTO {
  @ApiProperty({ description: 'Id del Operador' })
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @ApiProperty({ description: 'Email del Operador' })
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  readonly email: string;

  @ApiProperty({ description: 'Contraseña del Operador' })
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly password: string;

  @ApiProperty({ description: 'Role del Operador' })
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly role: string;

  @IsOptional()
  @IsNotEmpty()
  @ApiProperty()
  readonly buyerId: number;
}

export class UpdateOperatorDTO extends PartialType(
  OmitType(CreateOperatorDTO, ['id']), // nombre es lo unico que no podemos modificar
) {}

