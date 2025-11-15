import { Module } from '@nestjs/common';
import { InvoicesController } from './invoices.controller';
import { GrpcClientService } from '../grpc/grpc-client.service';

@Module({
  controllers: [InvoicesController],
  providers: [GrpcClientService],
})
export class InvoicesModule {}