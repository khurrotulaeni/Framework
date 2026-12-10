
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Permission } from './entities/permissions.entity.js';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
  ) {}

  // CREATE
  async create(data: {
    name: string;
    description?: string;
    isActive?: boolean;
  }) {
    const existingPermission = await this.permissionRepository.findOneBy({
      name: data.name,
    });

    if (existingPermission) {
      throw new ConflictException('Permission sudah tersedia');
    }

    const permission = this.permissionRepository.create(data);
    return await this.permissionRepository.save(permission);
  }

  // READ ALL
  async findAll() {
    return await this.permissionRepository.find();
  }

  // READ ONE
  async findOne(id: string) {
    const permission = await this.permissionRepository.findOneBy({ id });

    if (!permission) {
      throw new NotFoundException('Permission tidak ditemukan');
    }

    return permission;
  }

  // UPDATE
  async update(
    id: string,
    data: {
      name?: string;
      description?: string;
      isActive?: boolean;
    },
  ) {
    const permission = await this.findOne(id);

    if (data.name && data.name !== permission.name) {
      const existingPermission = await this.permissionRepository.findOneBy({
        name: data.name,
      });

      if (existingPermission) {
        throw new ConflictException('Nama permission sudah digunakan');
      }
    }

    Object.assign(permission, data);

    return await this.permissionRepository.save(permission);
  }

  // DELETE
  async remove(id: string) {
    const permission = await this.permissionRepository.findOne({
      where: { id },
      relations: { roles: true },
    });

    if (!permission) {
      throw new NotFoundException('Permission tidak ditemukan');
    }

    if (permission.roles.length > 0) {
      throw new BadRequestException(
        'Permission masih digunakan oleh role dan tidak bisa dihapus',
      );
    }

    await this.permissionRepository.delete(id);

    return { message: 'Permission berhasil dihapus' };
  }
}
