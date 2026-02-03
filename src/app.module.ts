import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { IsacModule } from './isac/isac.modules';

@Module({
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
  imports: [AuthModule, IsacModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
