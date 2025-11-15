import { Module } from '@nestjs/common';
import { ReportsController } from './reports.controller';
import { GrpcClientService } from '../grpc/grpc-client.service';

@Module({
  controllers: [ReportsController],
  providers: [GrpcClientService],
})
export class ReportsModule {}