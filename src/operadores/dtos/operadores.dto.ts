import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateOperadorDTO {
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @IsString()
  @IsNotEmpty()
  @IsEmail()
  readonly email: string;

  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly password: string;

  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly role: string;
}

export class UpdateProductDTO extends PartialType(
  OmitType(CreateOperadorDTO, ['id']), // nombre es lo unico que no podemos modificar
) {}
