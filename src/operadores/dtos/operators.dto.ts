import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateOperatorsDTO {
  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  readonly email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly password: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly role: string;
}

export class UpdateOperatorsDTO extends PartialType(
  OmitType(CreateOperatorsDTO, ['password']), // email es lo unico que no podemos modificar
) {}

export class OperatorsResponseDTO extends PartialType(
  OmitType(CreateOperatorsDTO, ['password']), // email es lo unico que no podemos modificar
) {}
