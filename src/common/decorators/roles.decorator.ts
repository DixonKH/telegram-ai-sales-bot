import { SetMetadata } from '@nestjs/common';

// Custom decorator to define roles for endpoints
export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);