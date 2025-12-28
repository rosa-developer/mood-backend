import { Injectable } from '@nestjs/common';
import { CreateMoodDto } from './dto/create-mood.dto';

@Injectable()
export class MoodsService {
  private moods: string[] = [];

  getAll() {
    return this.moods;
  }

  create(createMoodDto: CreateMoodDto) {
    this.moods.push(createMoodDto.mood);
    return createMoodDto;
  }
}
