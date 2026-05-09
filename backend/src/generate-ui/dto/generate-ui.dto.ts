import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class GenerateUiDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  prompt: string;
}

export class IterateDto {
  @IsString()
  @IsNotEmpty()
  message: string;
}
