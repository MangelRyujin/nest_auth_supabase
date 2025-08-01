import { Controller, Post, Body, UseGuards, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import {  LocalStrategy } from './local-auth.guard';
import {UpdateMetaDto} from './dto/update-auth.dto'
import { VerifyEmailDto , CreateAuthDto } from './dto/create-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signUp(@Body() createAuthDto:CreateAuthDto) {
    return this.authService.signUp(createAuthDto.email, createAuthDto.password, createAuthDto?.data);
  }

  @Post('verify-email')
  async verifyEmail(@Body() verifyEmailDto:VerifyEmailDto) {
    return this.authService.verifyEmail(verifyEmailDto.token);
  }

  @Post('signin')
  async signIn(@Body() body: { email: string; password: string }) {
    try {
      const data = await this.authService.signIn(body.email, body.password);
      
      if (!data.session) {
        throw new UnauthorizedException('Login failed: No session returned');
      }

      return {
        access_token: data.session.access_token, 
        refresh_token: data.session.refresh_token,
        token_type: data.session.token_type, 
        expires_in: data.session.expires_in,
        expires_at: data.session.expires_at, 
        user: data.user,
      };
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
  }

  @Post('signout')
  async signOut() {
    return this.authService.signOut();
  }

  @Post('user')
  @UseGuards(LocalStrategy)
  async getUser(@Body() body: { access_token: string }) {
    try {
      return await this.authService.getUser(body.access_token);
    } catch (error) {
      throw error;
    }
  }

  @Post('update-user')
  @UseGuards(LocalStrategy)
  async updateUser(
    @Body() updateData: UpdateMetaDto
  ) {
    try {
      return await this.authService.updateUser(updateData);
    } catch (error) {
      throw error;
    }
  }

  @Post('password-reset')
  async sendPasswordResetEmail(
    @Body() body: { email: string}
  ) {
    try {
      return await this.authService.sendPasswordResetEmail(body.email);
    } catch (error) {
      throw error;
    }
  }

}