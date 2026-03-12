import { Repository } from 'typeorm';
import { SetMetadata } from '@nestjs/common';

export const TYPEORM_CUSTOM_REPOISON = 'TYPEORM_CUSTOM_REPOSITORY';

export function CustomRepository(entity: Function): ClassDecorator {
  return SetMetadata(TYPEORM_CUSTOM_REPOISON, entity);
}