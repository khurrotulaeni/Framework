
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersController } from './users.controller.js';
import { UserService } from './users.service.js';
import { User } from '../user/entities/user.entity.js';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    controllers: [UsersController],
    providers: [UserService],
    exports: [UserService],
})
export class UsersModule {}
