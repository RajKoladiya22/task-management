import { validatedEnv } from "./validate-env";


interface JwtConfig {
  secret: string;
  expiresIn: string;
  RefreshScret: string;
  RefreshExpiresIn: string;
}




export interface EnvConfig {
  nodeEnv: string;
  host: string;
  port: number;
  databaseUrl: string;
  apikey: string;
  saltRounds: string;
  jwt: JwtConfig;

}

const {
  NODE_ENV,
  HOST,
  PORT,
  DATABASE_URL,
  STATIC_TOKEN,
  SALT_ROUNDS,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  JWT_REFRESH_SECRET,
  JWT_REFRESH_EXPIRES_IN
} = validatedEnv;

export const envConfiguration = (): EnvConfig => ({


  nodeEnv: NODE_ENV,
  host: HOST,
  port: PORT,
  databaseUrl: DATABASE_URL,
  apikey: STATIC_TOKEN,
  saltRounds: SALT_ROUNDS,
  jwt: { secret: JWT_SECRET, expiresIn: JWT_EXPIRES_IN, RefreshScret: JWT_REFRESH_SECRET, RefreshExpiresIn: JWT_REFRESH_EXPIRES_IN },





});
