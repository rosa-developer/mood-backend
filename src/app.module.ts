import { Module } from '@nestjs/common';
import { MoodsModule } from './moods/moods.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [AuthModule, MoodsModule],
})
export class AppModule {}
