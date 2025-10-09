import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
  ) {}

  async register(name: string, email: string, password: string) {
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new UnauthorizedException('User already exists');
    }
  
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new this.userModel({ name, email, password: hashedPassword });
    await newUser.save();
  
    
    const { _id, name: savedName, email: savedEmail } = newUser;

    const token = this.jwtService.sign({ userId: _id, email: savedEmail });
  
    return {
      status: 'success',
      message: 'User registered successfully',
      data: {
        user_id: _id,
        name: savedName,
        email: savedEmail,
        token, // Optional
      },
    };
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email }).lean();
    if (!user) throw new UnauthorizedException('Invalid credentials');
  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');
  
    const token = this.jwtService.sign({ userId: user._id, email: user.email });
  
    // Remove password before sending response
    const { password: _, ...userData } = user;
  
    return {
      status: true,
      message: 'Login successful',
      data: {
        user_id: user._id,
        name: userData.name,
        email: userData.email,
        token,
      },
    };
  }
  
  
}
