import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Movie, MovieDocument } from './movie.schema';

@Injectable()
export class MovieService {
  constructor(@InjectModel(Movie.name) private movieModel: Model<MovieDocument>) {}

  // Create a new movie
  async create(movieData: Partial<Movie>): Promise<Movie> {
    try {
      const movie = new this.movieModel(movieData);
      return await movie.save();
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  // Get all movies with pagination and optional filters
  async findAll(
    page = 1,
    limit = 10,
    genre?: string,
    featured?: boolean
  ): Promise<{ total: number; movies: Movie[] }> {
    const filter: any = {};
    if (genre) filter.genres = genre;
    if (featured !== undefined) filter.is_featured = featured;

    const total = await this.movieModel.countDocuments(filter);
    const movies = await this.movieModel
      .find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();

    return { total, movies };
  }

  // Get a single movie by ID
  async findOne(id: string): Promise<Movie> {
    const movie = await this.movieModel.findById(id).exec();
    if (!movie) throw new NotFoundException('Movie not found');
    return movie;
  }

  // Update a movie by ID
  async update(id: string, movieData: Partial<Movie>): Promise<Movie> {
    const updated = await this.movieModel.findByIdAndUpdate(id, movieData, { new: true }).exec();
    if (!updated) throw new NotFoundException('Movie not found');
    return updated;
  }

  // Delete a movie by ID
  async remove(id: string): Promise<{ deleted: boolean }> {
    const result = await this.movieModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException('Movie not found');
    return { deleted: true };
  }
}
