import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createClient } from '@supabase/supabase-js';
import { config } from 'src/config';
import { LocalStrategy } from './local-auth.guard';


@Module({
  imports: [ConfigModule],
  providers: [
    AuthService,
    {
      provide: 'SUPABASE_CLIENT',
      useFactory: (configService: ConfigService) => {
        const supabaseUrl = config.SUPABASE_URL;
        const supabaseKey = config.SUPABASE_KEY;
        return createClient(supabaseUrl, supabaseKey);
      },
      inject: [ConfigService],
    },
    LocalStrategy
  ],
  controllers: [AuthController],
})
export class AuthModule {}