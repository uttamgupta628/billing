import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GrpcClientService } from '../grpc/grpc-client.service';
import { lastValueFrom } from 'rxjs';

@Controller('invoices')
@UseGuards(AuthGuard('jwt'))
export class InvoicesController {
  constructor(private grpcClient: GrpcClientService) {}

  @Get()
  async findAll(@Query('limit') limit: number = 10, @Query('offset') offset: number = 0) {
    const invoiceService = this.grpcClient.getInvoiceService();
    return await lastValueFrom(invoiceService.findAll({ limit: Number(limit), offset: Number(offset) }));
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const invoiceService = this.grpcClient.getInvoiceService();
    return await lastValueFrom(invoiceService.findOne({ id }));
  }
}