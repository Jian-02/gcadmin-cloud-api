import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { RequestWithUser } from '../common/types/request-with-user';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<RequestWithUser>();

    if (req.headers['x-dev-user']) {
      req.user = {
        id: String(req.headers['x-dev-user']),
        roles: ['ADMIN'],
      };
      return true;
    }

    return false;
  }
}
