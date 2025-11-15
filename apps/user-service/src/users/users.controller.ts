import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UsersService } from './users.service';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @GrpcMethod('UserService', 'FindAll')
  async findAll(data: { limit: number; offset: number }) {
    const { limit = 10, offset = 0 } = data;
    const result = await this.usersService.findAll(limit, offset);
    return {
      users: result.users.map(user => ({
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt.toISOString(),
      })),
      total: result.total,
    };
  }

  @GrpcMethod('UserService', 'FindOne')
  async findOne(data: { id: string }) {
    const user = await this.usersService.findOne(data.id);
    if (!user) {
      throw new Error('User not found');
    }
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
    };
  }

  @GrpcMethod('UserService', 'ValidateUser')
  async validateUser(data: { email: string; password: string }) {
    console.log('[USER-SERVICE] ValidateUser called with email:', data.email);
    const result = await this.usersService.validateUser(data.email, data.password);
    console.log('[USER-SERVICE] Validation result:', JSON.stringify(result));
    return {
      valid: result.valid,
      user: result.user ? {
        id: result.user.id,
        email: result.user.email,
        name: result.user.name,
        createdAt: result.user.createdAt.toISOString(),
      } : null,
    };
  }
}