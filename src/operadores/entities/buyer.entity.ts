// buyer.entity.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
class direcciones {
  @Prop({ required: true })
  calle: string;

  @Prop({ required: true })
  numero: number;

  @Prop({ required: true })
  ciudad: string;
}

@Schema()
export class Buyer extends Document {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  apellido: string;

  @Prop({ type: Number })
  telefono: number;

  @Prop({
    type: [direcciones],
  })
  direcciones: Types.Array<direcciones>;
}

export const BuyerSchema = SchemaFactory.createForClass(Buyer);
export const AddressSchema = SchemaFactory.createForClass(direcciones);
