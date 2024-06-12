import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Category extends Document {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: false })
  imagen: string;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
