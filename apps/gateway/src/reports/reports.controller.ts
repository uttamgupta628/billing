import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GrpcClientService } from '../grpc/grpc-client.service';
import { lastValueFrom } from 'rxjs';

@Controller('reports')
@UseGuards(AuthGuard('jwt'))
export class ReportsController {
  constructor(private grpcClient: GrpcClientService) {}

  @Get('user-invoices')
  async getUserInvoices(@Query('limit') limit: number = 10, @Query('offset') offset: number = 0) {
    const invoiceService = this.grpcClient.getInvoiceService();
    const userService = this.grpcClient.getUserService();

    const invoicesResult: any = await lastValueFrom(
      invoiceService.findAll({ limit: Number(limit), offset: Number(offset) })
    );

    const enrichedInvoices = await Promise.all(
      invoicesResult.invoices.map(async (invoice: any) => {
        try {
          const user: any = await lastValueFrom(userService.findOne({ id: invoice.userId }));
          return {
            ...invoice,
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
            },
          };
        } catch (error) {
          return {
            ...invoice,
            user: null,
          };
        }
      })
    );

    return {
      invoices: enrichedInvoices,
      total: invoicesResult.total,
    };
  }
}