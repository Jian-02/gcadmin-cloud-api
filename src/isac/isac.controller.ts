import { Controller, Post, Body, Res, HttpStatus } from '@nestjs/common';
import express from 'express';

@Controller('isac')
export class IsacController {
  @Post('login/process')
  loginProcess(@Body() body: any, @Res() res: express.Response) {
    // 1. 프론트에서 넘어온 데이터(ID, PW 등) 콘솔에 출력
    console.log('====================================');
    console.log('Frontend로부터 들어온 데이터:', body);
    console.log('====================================');

    // 2. JSON 형태로 리다이렉트할 주소를 프론트에 전달
    // (Axios 요청은 백엔드에서 바로 redirect를 쳐도 브라우저가 이동하지 않기 때문)
    return res.status(HttpStatus.OK).json({
      isError: false,
      errorCode: 0,
      // 프론트의 setLogin(response)이 필요한 정보를 다 넣어줍니다.
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      user: { id: body.loginId, name: 'TestUser' },
      token: 'dummy-token-for-test',
    });
  }
}
