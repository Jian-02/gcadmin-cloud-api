import { Request } from 'express';

export interface AuthUser {
  id: string;
  roles: string[];
}

export interface RequestWithUser extends Request {
  user?: AuthUser;
}
