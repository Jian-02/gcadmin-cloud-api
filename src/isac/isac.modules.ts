import { Module } from '@nestjs/common';
import { IsacController } from './isac.controller';

@Module({
  controllers: [IsacController],
})
export class IsacModule {}
