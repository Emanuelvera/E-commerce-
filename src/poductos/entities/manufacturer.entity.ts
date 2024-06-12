import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Manufacturer extends Document {
  @Prop({ required: true })
  nombre: string;

  @Prop()
  direccion: string;

  @Prop({ type: String, index: true })
  email: string;

  @Prop({ type: Number })
  stock: number;

  @Prop()
  imagen: string;
}

export const ManufacturerSchema = SchemaFactory.createForClass(Manufacturer);
