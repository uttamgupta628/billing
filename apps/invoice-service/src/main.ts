import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { join } from 'path';

async function bootstrap() {
  const port = process.env.GRPC_PORT || 50061;
  
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.GRPC,
    options: {
      package: 'invoice',
      protoPath: join(__dirname, '../../../proto/invoice.proto'),
      url: `0.0.0.0:${port}`,
    },
  });

  await app.listen();
  console.log(`Invoice Service is listening on port ${port}`);
}
bootstrap();