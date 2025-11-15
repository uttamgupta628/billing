import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { GrpcClientService } from '../grpc/grpc-client.service';

@Module({
  controllers: [UsersController],
  providers: [GrpcClientService],
})
export class UsersModule {}