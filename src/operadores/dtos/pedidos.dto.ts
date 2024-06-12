import { ApiProperty, OmitType, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePedidosDTO {
  @ApiProperty({ description: 'Fecha del pedido' })
  @IsNumber()
  @IsNotEmpty()
  readonly date: number;

  @ApiProperty({ description: 'Nombre del Operator' })
  @IsString()
  @IsNotEmpty()
  readonly Operator: string;

  @ApiProperty({ description: 'Nombre de los productos del pedido' })
  @IsString()
  @IsNotEmpty()
  //@isPositive()
  readonly products: string;
}

export class UpdatePedidosDTO extends PartialType(
  OmitType(CreatePedidosDTO, []), // nombre es lo unico que no podemos modificar
) {}

