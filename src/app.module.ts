import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MovieModule } from './movie/movie.module';

@Module({
  imports: [
    // ✅ Step 1: Load .env variables globally
    ConfigModule.forRoot({
      isGlobal: true, // taaki har module me ConfigModule import na karna pade
    }),

    // ✅ Step 2: Connect MongoDB using MongooseModule
    MongooseModule.forRoot(process.env.MONGO_URI, {
      dbName: process.env.DB_NAME || 'nestdb', // optional: agar specific db name chahiye
    }),

    // ✅ Step 3: Import your feature modules
    UserModule,
    MovieModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
