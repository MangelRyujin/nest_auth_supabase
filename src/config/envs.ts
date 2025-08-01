import 'dotenv/config';
import * as joi from 'joi';

interface EnvConfig {
    PORT: number;
    PASSWORD_RESET_URL: string;
    VERIFY_EMAIL_URL: string;
    SUPABASE_URL: string;
    SUPABASE_KEY: string;
    
}

const envSchema = joi.object<EnvConfig>({
    PORT: joi.number().required(),
    SUPABASE_URL: joi.string().required(),
    SUPABASE_KEY: joi.string().required(),
    
}).unknown(true);

const { error, value } = envSchema.validate(process.env);

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

 const envVars: EnvConfig = value;

 export const config = {
    PORT: envVars.PORT,
    PASSWORD_RESET_URL: envVars.PASSWORD_RESET_URL,
    VERIFY_EMAIL_URL: envVars.VERIFY_EMAIL_URL,
    SUPABASE_URL: envVars.SUPABASE_URL,
    SUPABASE_KEY: envVars.SUPABASE_KEY,
    
 }