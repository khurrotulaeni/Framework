
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Role } from './entities/roles.entity.js';
import { Permission } from '../permissions/entities/permissions.entity.js';
import { RolePermission } from '../permissions/entities/role_permissions.entity.js';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,

    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,

    @InjectRepository(RolePermission)
    private rolePermissionRepository: Repository<RolePermission>,
  ) {}

  // CREATE ROLE
  async create(data: {
    name: string;
    description?: string;
    isActive?: boolean;
  }) {
    const existingRole = await this.roleRepository.findOneBy({
      name: data.name,
    });

    if (existingRole) {
      throw new ConflictException('Role sudah tersedia');
    }

    const role = this.roleRepository.create(data);

    return await this.roleRepository.save(role);
  }

  // GET ALL ROLE
  async findAll() {
    return await this.roleRepository.find();
  }

  // GET DETAIL ROLE
  async findOne(id: string) {
    const role = await this.roleRepository.findOneBy({ id });

    if (!role) {
      throw new NotFoundException('Role tidak ditemukan');
    }

    return role;
  }

  // UPDATE ROLE
  async update(
    id: string,
    data: {
      name?: string;
      description?: string;
      isActive?: boolean;
    },
  ) {
    const role = await this.findOne(id);

    if (data.name && data.name !== role.name) {
      const existingRole = await this.roleRepository.findOneBy({
        name: data.name,
      });

      if (existingRole) {
        throw new ConflictException('Nama role sudah digunakan');
      }
    }

    Object.assign(role, data);

    return await this.roleRepository.save(role);
  }

  // DELETE ROLE
  async remove(id: string) {
    const role = await this.roleRepository.findOne({
      where: { id },
      relations: { userRoles: true },
    });

    if (!role) {
      throw new NotFoundException('Role tidak ditemukan');
    }

    if (role.userRoles.length > 0) {
      throw new BadRequestException(
        'Role masih digunakan oleh user dan tidak bisa dihapus',
      );
    }

    await this.roleRepository.delete(id);

    return {
      message: 'Role berhasil dihapus',
    };
  }


// ASSIGN PERMISSION KE ROLE
async assignPermission(roleId: string, permissionId: string) {
  const role = await this.roleRepository.findOneBy({
    id: roleId,
  });

  if (!role) {
    throw new NotFoundException('Role tidak ditemukan');
  }

  const permission = await this.permissionRepository.findOneBy({
    id: permissionId,
  });

  if (!permission) {
    throw new NotFoundException('Permission tidak ditemukan');
  }

  const existing = await this.rolePermissionRepository.findOneBy({
    roleId,
    permissionId,
  });

  if (existing) {
    throw new ConflictException(
      'Permission sudah diberikan kepada role ini',
    );
  }

  const rolePermission = this.rolePermissionRepository.create({
    roleId,
    permissionId,
  });

  return await this.rolePermissionRepository.save(rolePermission);
}

// MELIHAT PERMISSION MILIK ROLE
async findRolePermissions(roleId: string) {
  const role = await this.roleRepository.findOneBy({
    id: roleId,
  });

  if (!role) {
    throw new NotFoundException('Role tidak ditemukan');
  }

  return await this.rolePermissionRepository.find({
    where: { roleId },
    relations: { permission: true },
  });
}

// MENGHAPUS PERMISSION DARI ROLE
async removePermission(roleId: string, permissionId: string) {
  const rolePermission = await this.rolePermissionRepository.findOneBy({
    roleId,
    permissionId,
  });

  if (!rolePermission) {
    throw new NotFoundException(
      'Relasi role dan permission tidak ditemukan',
    );
  }

  await this.rolePermissionRepository.delete(rolePermission.id);

  return {
    message: 'Permission berhasil dilepas dari role',
  };
}

}
