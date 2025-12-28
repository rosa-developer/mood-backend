import { IsString, IsNotEmpty } from 'class-validator';

export class CreateMoodDto {
  @IsString()
  @IsNotEmpty()
  mood: string;
}
