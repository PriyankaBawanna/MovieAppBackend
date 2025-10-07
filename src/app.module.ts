import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { MovieModule } from './movie/movie.module';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGO_URI!),
    UserModule,
    MovieModule,
  ],
})
export class AppModule {}


/**
 * https://cloud.mongodb.com/v2/68e55ea33181b56683df91eb#/overview
 */