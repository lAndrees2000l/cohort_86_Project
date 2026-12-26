import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './users.entity.js';
import { UserRepository } from './users.repository.js';
import { UsersService } from './users.service.js';
import { UserMapper } from './dto/users.mapper.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UserRepository, UsersService, UserMapper],
  exports: [UsersService, UserMapper],
})
class UsersModule {}

export { UsersModule };
