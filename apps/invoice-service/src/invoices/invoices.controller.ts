import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { InvoicesService } from './invoices.service';

@Controller()
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @GrpcMethod('InvoiceService', 'FindAll')
  async findAll(data: { limit: number; offset: number }) {
    const { limit = 10, offset = 0 } = data;
    const result = await this.invoicesService.findAll(limit, offset);
    return {
      invoices: result.invoices.map(invoice => ({
        id: invoice.id,
        userId: invoice.userId,
        amount: invoice.amount,
        status: invoice.status,
        description: invoice.description,
        createdAt: invoice.createdAt.toISOString(),
      })),
      total: result.total,
    };
  }

  @GrpcMethod('InvoiceService', 'FindOne')
  async findOne(data: { id: string }) {
    const invoice = await this.invoicesService.findOne(data.id);
    if (!invoice) {
      throw new Error('Invoice not found');
    }
    return {
      id: invoice.id,
      userId: invoice.userId,
      amount: invoice.amount,
      status: invoice.status,
      description: invoice.description,
      createdAt: invoice.createdAt.toISOString(),
    };
  }

  @GrpcMethod('InvoiceService', 'FindByUserId')
  async findByUserId(data: { userId: string; limit: number; offset: number }) {
    const { userId, limit = 10, offset = 0 } = data;
    const result = await this.invoicesService.findByUserId(userId, limit, offset);
    return {
      invoices: result.invoices.map(invoice => ({
        id: invoice.id,
        userId: invoice.userId,
        amount: invoice.amount,
        status: invoice.status,
        description: invoice.description,
        createdAt: invoice.createdAt.toISOString(),
      })),
      total: result.total,
    };
  }
}