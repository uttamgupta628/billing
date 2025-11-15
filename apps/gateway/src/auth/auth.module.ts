import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { GrpcClientService } from '../grpc/grpc-client.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, GrpcClientService],
})
export class AuthModule {}