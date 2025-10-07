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

  @Prop()
  original_title: string;

  @Prop()
  description: string;

  @Prop({ type: Date })
  release_date: Date;

  @Prop()
  runtime: number;

  @Prop([String])
  genres: string[];

  @Prop()
  language: string;

  @Prop()
  country: string;

  @Prop()
  director: string;

  @Prop([String])
  writers: string[];

  @Prop({ type: [CastSchema] })
  cast: Cast[];

  @Prop()
  rating: number;

  @Prop()
  votes: number;

  @Prop()
  poster_url: string;

  @Prop()
  trailer_url: string;

  @Prop([String])
  images: string[];

  @Prop({ default: false })
  is_featured: boolean;

  @Prop([String])
  available_on: string[];

  @Prop([String])
  tags: string[];
}

export const MovieSchema = SchemaFactory.createForClass(Movie);
