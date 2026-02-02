import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import { RequestWithUser } from '../common/types/request-with-user';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1️⃣ 컨트롤러 / 핸들러에 선언된 role 메타데이터 읽기
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // role 요구 없으면 통과
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // 2️⃣ HTTP Request로 명확히 한정
    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest<RequestWithUser>();

    const user = request.user;

    // 3️⃣ 인증 정보 없으면 차단
    if (!user || !Array.isArray(user.roles)) {
      return false;
    }

    // 4️⃣ 하나라도 매칭되면 통과
    return requiredRoles.some((role) => user.roles.includes(role));
  }
}
