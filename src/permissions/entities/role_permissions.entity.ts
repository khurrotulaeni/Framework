import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';

import type { Role } from '../../roles/entities/roles.entity.js';
import type { Permission } from './permissions.entity.js';

@Entity('role_permissions')
@Unique(['roleId', 'permissionId'])
export class RolePermission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'role_id' })
  roleId: string;

  @Column({ name: 'permission_id' })
  permissionId: string;

  @ManyToOne('Role', 'rolePermissions', {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @ManyToOne('Permission', 'roles', {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'permission_id' })
  permission: Permission;
}