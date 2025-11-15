import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { InvoicesModule } from './invoices/invoices.module';
import { ReportsModule } from './reports/reports.module';
import { GrpcClientService } from './grpc/grpc-client.service';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key',
      signOptions: { expiresIn: '24h' },
    }),
    AuthModule,
    UsersModule,
    InvoicesModule,
    ReportsModule,
  ],
  providers: [GrpcClientService],
  exports: [GrpcClientService],
})
export class AppModule {}