import { UseGuards, Get, Controller } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { MoodsService } from './moods.service';

@Controller('moods')
@UseGuards(AuthGuard('jwt'))

export class MoodsController {
  constructor(private readonly moodsService: MoodsService) {}

  @Get()
  getAll() {
    return this.moodsService.getAll();
  }
}
