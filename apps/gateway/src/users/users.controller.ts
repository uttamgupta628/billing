import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GrpcClientService } from '../grpc/grpc-client.service';
import { lastValueFrom } from 'rxjs';

@Controller('users')
@UseGuards(AuthGuard('jwt'))
export class UsersController {
  constructor(private grpcClient: GrpcClientService) {}

  @Get()
  async findAll(@Query('limit') limit: number = 10, @Query('offset') offset: number = 0) {
    const userService = this.grpcClient.getUserService();
    return await lastValueFrom(userService.findAll({ limit: Number(limit), offset: Number(offset) }));
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const userService = this.grpcClient.getUserService();
    return await lastValueFrom(userService.findOne({ id }));
  }
}