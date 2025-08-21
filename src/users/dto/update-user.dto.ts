// src/users/dto/update-user.dto.ts
import { IsString, IsNotEmpty } from 'class-validator';

export class UpdateUserDto {
  @IsString()
  @IsNotEmpty()
  first_name: string;

  @IsString()
  @IsNotEmpty()
  last_name: string;

  @IsString()
  phone: string;

  @IsString()
  email: string;

  @IsString()
  password: string;
}
