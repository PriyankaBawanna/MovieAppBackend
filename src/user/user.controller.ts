import { Controller, Post, Res, Body } from '@nestjs/common';
import { UserService } from './user.service';
import type { Response } from 'express'; 

@Controller('auth')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  register(@Body() body: { name: string; email: string; password: string }) {
    return this.userService.register(body.name, body.email, body.password);
  }

  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.userService.login(body.email, body.password);
  }
  
  
}
