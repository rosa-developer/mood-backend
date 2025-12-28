
import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('moods')
export class MoodsController {
  @Get()
  getAll() {
    return ["😊 Happy", "😐 Neutral", "😢 Sad", "😡 Angry"];
  }

  @Post()
  create(@Body() body) {
    return { message: "Mood received", data: body };
  }
}
