import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAuthDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    user_name: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    password: string;
}