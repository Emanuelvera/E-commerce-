import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateOperadorDTO {
  @ApiProperty({ description: 'Id del Operador' })
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @ApiProperty({ description: 'Email del operador' })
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
}

export class UpdateProductDTO extends PartialType(
  OmitType(CreateOperadorDTO, ['id']), // nombre es lo unico que no podemos modificar
) {}
