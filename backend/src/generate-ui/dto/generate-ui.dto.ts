import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class GenerateUiDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  prompt: string;

  @IsOptional()
  @IsString()
  provider?: string;

  @IsOptional()
  @IsString()
  model?: string;
}

export class IterateDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsString()
  provider?: string;

  @IsOptional()
  @IsString()
  model?: string;
}
