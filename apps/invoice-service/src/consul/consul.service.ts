import { Injectable } from '@nestjs/common';
import Consul = require('consul');

@Injectable()
export class ConsulService {
  private consul: Consul.Consul;
  private serviceId: string;

  constructor() {
    this.consul = new Consul({
      host: process.env.CONSUL_HOST || 'localhost',
      port: process.env.CONSUL_PORT || '8500',
      promisify: true,
    });
    this.serviceId = process.env.SERVICE_INSTANCE || 'invoice-service-1';
  }

  async registerService() {
    const port = parseInt(process.env.GRPC_PORT) || 50061;
    
    try {
      await this.consul.agent.service.register({
        id: this.serviceId,
        name: 'invoice-service',
        address: this.serviceId,
        port: port,
        check: {
          ttl: '10s',
          deregister_critical_service_after: '1m',
        },
      });

      console.log('Service registered with Consul: ' + this.serviceId);
      
      setInterval(async () => {
        try {
          await this.consul.agent.check.pass({ id: 'service:' + this.serviceId });
        } catch (err) {
          console.error('Health check failed:', err);
        }
      }, 5000);
    } catch (error) {
      console.error('Failed to register with Consul:', error);
    }
  }
}