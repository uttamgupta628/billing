import { Injectable, OnModuleInit } from '@nestjs/common';
import { ClientGrpc, ClientProxyFactory, Transport } from '@nestjs/microservices';
import Consul = require('consul');

interface UserService {
  findAll(data: any): any;
  findOne(data: any): any;
  validateUser(data: any): any;
}

interface InvoiceService {
  findAll(data: any): any;
  findOne(data: any): any;
  findByUserId(data: any): any;
}

@Injectable()
export class GrpcClientService implements OnModuleInit {
  private consul: Consul.Consul;
  private userServiceClients: ClientGrpc[] = [];
  private invoiceServiceClients: ClientGrpc[] = [];
  private userServiceIndex = 0;
  private invoiceServiceIndex = 0;

  constructor() {
    this.consul = new Consul({
      host: process.env.CONSUL_HOST || 'localhost',
      port: process.env.CONSUL_PORT || '8500',
      promisify: true,
    });
  }

  async onModuleInit() {
    await this.discoverServices();
    setInterval(() => this.discoverServices(), 30000);
  }

  private async discoverServices() {
    try {
      const userServices: any = await this.consul.health.service({ service: 'user-service', passing: true });
      
      if (Array.isArray(userServices) && userServices.length > 0) {
        this.userServiceClients = userServices.map((service: any) => {
          return ClientProxyFactory.create({
            transport: Transport.GRPC,
            options: {
              package: 'user',
              protoPath: '/app/proto/user.proto',
              url: service.Service.Address + ':' + service.Service.Port,
            },
          }) as ClientGrpc;
        });
      }

      const invoiceServices: any = await this.consul.health.service({ service: 'invoice-service', passing: true });
      
      if (Array.isArray(invoiceServices) && invoiceServices.length > 0) {
        this.invoiceServiceClients = invoiceServices.map((service: any) => {
          return ClientProxyFactory.create({
            transport: Transport.GRPC,
            options: {
              package: 'invoice',
              protoPath: '/app/proto/invoice.proto',
              url: service.Service.Address + ':' + service.Service.Port,
            },
          }) as ClientGrpc;
        });
      }

      console.log('Discovered ' + this.userServiceClients.length + ' user service instances');
      console.log('Discovered ' + this.invoiceServiceClients.length + ' invoice service instances');
    } catch (error) {
      console.error('Service discovery failed:', error);
    }
  }

  getUserService(): UserService {
    if (this.userServiceClients.length === 0) {
      throw new Error('No user service instances available');
    }
    const client = this.userServiceClients[this.userServiceIndex];
    this.userServiceIndex = (this.userServiceIndex + 1) % this.userServiceClients.length;
    return client.getService<UserService>('UserService');
  }

  getInvoiceService(): InvoiceService {
    if (this.invoiceServiceClients.length === 0) {
      throw new Error('No invoice service instances available');
    }
    const client = this.invoiceServiceClients[this.invoiceServiceIndex];
    this.invoiceServiceIndex = (this.invoiceServiceIndex + 1) % this.invoiceServiceClients.length;
    return client.getService<InvoiceService>('InvoiceService');
  }
}