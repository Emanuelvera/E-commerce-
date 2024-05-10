import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePedidosDTO {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  readonly date: number;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  readonly operador: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly products: string;
}

export class UpdatePedidosDTO extends PartialType(
  OmitType(CreatePedidosDTO, []), // nombre es lo unico que no podemos modificar
) {}
