
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';

import { RolesService } from './roles.service.js';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  // CREATE ROLE
  @Post()
  create(
    @Body()
    body: {
      name: string;
      description?: string;
      isActive?: boolean;
    },
  ) {
    return this.rolesService.create(body);
  }

  // GET ALL ROLE
  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  // GET DETAIL ROLE
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolesService.findOne(id);
  }

  // UPDATE ROLE
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    body: {
      name?: string;
      description?: string;
      isActive?: boolean;
    },
  ) {
    return this.rolesService.update(id, body);
  }

  
  // DELETE ROLE
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rolesService.remove(id);
  }

  // ASSIGN PERMISSION KE ROLE
  @Post(':id/permissions')
  assignPermission(
    @Param('id') id: string,
    @Body() body: { permissionId: string },
  ) {
    return this.rolesService.assignPermission(
      id,
      body.permissionId,
    );
  }

  // GET PERMISSION MILIK ROLE
  @Get(':id/permissions')
  findRolePermissions(@Param('id') id: string) {
    return this.rolesService.findRolePermissions(id);
  }

  // HAPUS PERMISSION DARI ROLE
  @Delete(':roleId/permissions/:permissionId')
  removePermission(
    @Param('roleId') roleId: string,
    @Param('permissionId') permissionId: string,
  ) {
    return this.rolesService.removePermission(
      roleId,
      permissionId,
    );
  }
}
