import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MovieDocument = Movie & Document;

// Sub-document for cast
@Schema()
export class Cast {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  character: string;
}

export const CastSchema = SchemaFactory.createForClass(Cast);

// Main Movie schema
@Schema({ timestamps: true })
export class Movie {
  @Prop({ required: true })
  title: string;

  @Prop({ type: Date, required: true })
  release_date: Date;

  @Prop({ required: true })
  runtime: number;

  @Prop({ required: true })
  language: string;

  @Prop({ type: [CastSchema], required: true })
  cast: Cast[];

  @Prop({ required: true })
  poster_url: string;
}

export const MovieSchema = SchemaFactory.createForClass(Movie);
