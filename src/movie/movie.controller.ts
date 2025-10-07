import { Controller, Get, Post, Body, Param, Put, Delete, Query } from '@nestjs/common';
import { MovieService } from './movie.service';
import { Movie } from './movie.schema';

@Controller('movies')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  // Create a new movie
  @Post()
  async create(@Body() movie: Partial<Movie>) {
    return this.movieService.create(movie);
  }

  // Get all movies with pagination and optional filters
  @Get()
  async findAll(
    @Query('page') page: string,
    @Query('limit') limit: string,
    @Query('genre') genre?: string,
    @Query('featured') featured?: string
  ) {
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const isFeatured = featured !== undefined ? featured === 'true' : undefined;

    return this.movieService.findAll(pageNum, limitNum, genre, isFeatured);
  }

  // Get a single movie by ID
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.movieService.findOne(id);
  }

  // Update a movie by ID
  @Put(':id')
  async update(@Param('id') id: string, @Body() updateData: Partial<Movie>) {
    return this.movieService.update(id, updateData);
  }

  // Delete a movie by ID
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.movieService.remove(id);
  }


    // Bulk insert movies
    @Post('bulk')
    async createBulk(@Body() movies: Partial<Movie>[]) {
      // Validate input
      if (!Array.isArray(movies) || movies.length === 0) {
        throw new Error('Payload must be a non-empty array of movies.');
      }
  
      return Promise.all(movies.map(movie => this.movieService.create(movie)));
    }
}
