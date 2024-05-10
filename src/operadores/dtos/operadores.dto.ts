import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateOperadorDTO {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  readonly id: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @IsEmail()
  readonly email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly password: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly role: string;
}

export class UpdateProductDTO extends PartialType(
  OmitType(CreateOperadorDTO, ['id']), // nombre es lo unico que no podemos modificar
) {}
