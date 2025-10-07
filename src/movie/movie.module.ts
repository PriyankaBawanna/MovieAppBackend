import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MovieService } from './movie.service';
import { MovieController } from './movie.controller';
import { Movie, MovieSchema } from './movie.schema';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    // Movie schema registration
    MongooseModule.forFeature([{ name: Movie.name, schema: MovieSchema }]),

    // JWT setup using ConfigService
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET') || 'defaultSecret',
        signOptions: { expiresIn: '1d' },
      }),
      inject: [ConfigService],
    }),

    // ConfigModule for reading environment variables
    ConfigModule,
  ],
  controllers: [MovieController],
  providers: [MovieService],
  exports: [MovieService], // export service if needed elsewhere
})
export class MovieModule {}
