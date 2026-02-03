import { Controller, Post, Body } from '@nestjs/common';

@Controller('isac')
export class IsacController {
  @Post('login/process')
  loginProcess(@Body() body: any) {
    // ❗ body.loginId / body.password는 받지만 사용 안 함
    // (기존 프론트 구조 유r지용)

    const redirectUrl =
      'https://login.mypurecloud.jp/oauth/authorize' +
      '?client_id=fbbbdb54-cdfe-4092-836e-503261a68012' +
      '&response_type=code' +
      '&redirect_uri=http://localhost:3001/isac/login/callback';

    return {
      result: 'SUCCESS',
      redirectUrl,
    };
  }
}
