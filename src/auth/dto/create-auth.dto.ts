import { IsString } from "class-validator";
import { UpdateMetaDto } from "./update-auth.dto";

export class CreateAuthDto {
    email: string;
    password: string;
    data?: UpdateMetaDto;
}

export class VerifyEmailDto {
  @IsString()
  token: string;
}