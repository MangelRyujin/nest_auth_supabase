import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import {  UpdateMetaDto } from './dto/update-auth.dto';
import { config } from 'src/config';


@Injectable()
export class AuthService {
  constructor(
    @Inject('SUPABASE_CLIENT') private supabase: SupabaseClient,
  ) {}

  async signUp(email: string, password: string, metaData?: UpdateMetaDto) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: config.VERIFY_EMAIL_URL,
        data: metaData ? {
          phone: metaData.phone,
          rol: metaData.rol,
          ubdepartment: metaData.ubdepartment,
          ubprovince: metaData.ubprovince,
          ubdistrict: metaData.ubdistrict
        } : undefined
      }
    });

    if (error) throw error;
    return data;
  }

  async verifyEmail(token: string) {
    const { data, error } = await this.supabase.auth.verifyOtp({
      token_hash: token,
      type: 'email'
    });

    if (error) throw error;
    return data;
  }

  async signIn(email: string, password: string) {
  const { data, error } = await this.supabase.auth.signInWithPassword({
    email,
    password,
  });

    if (error) throw new UnauthorizedException('Invalid credentials');
    return data; 
  }

  async signOut() {
    const { error } = await this.supabase.auth.signOut();
    if (error) throw error;
    return { message: 'Logged out successfully' };
  }

  async getUser(sessionToken: string) {
    const { data: { user }, error } = await this.supabase.auth.getUser(sessionToken);

    if (error) {
      
      throw new UnauthorizedException({
        statusCode: 401,
        message: error.message, 
      });
    }

    if (!user) {
        throw new UnauthorizedException('User not found');
    }

    return user;
  }

  async updateUser(updateData: UpdateMetaDto) {
    
    const updatePayload: {
      data?: any;
    } = {};
    
    const customData: any = {};
    if (updateData?.phone) customData.phone = updateData?.phone;
    if (updateData?.rol) customData.rol = updateData?.rol;
    if (updateData?.ubdepartment) customData.ubdepartment = updateData?.ubdepartment;
    if (updateData?.ubprovince) customData.ubprovince = updateData?.ubprovince;
    if (updateData?.ubdistrict) customData.ubdistrict = updateData?.ubdistrict;

    if (Object.keys(customData).length > 0) {
      updatePayload.data = customData;
    }
    const { data, error } = await this.supabase.auth.updateUser(updatePayload)
    
    if (error) {
      throw new UnauthorizedException({
        statusCode: 401,
        message: error.message,
      });
    }

    
    return data;
  }

  async sendPasswordResetEmail(email: string) {
      try {
        const { data, error } = await this.supabase.auth.resetPasswordForEmail(
          email,
          {
            redirectTo: config.PASSWORD_RESET_URL,
          });

        if (error) {
          throw error;
        }
        if (data) {
          console.log(data)
        }
        return { status: 200 , message: 'Email by reset password has send' };
      } catch (error) {
        return { status: error.status , message: error.message };
      }
    }
  
}