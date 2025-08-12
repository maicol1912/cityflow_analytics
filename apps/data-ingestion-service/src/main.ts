import { NestFactory } from '@nestjs/core';
import { DataIngestionServiceModule } from './data-ingestion-service.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(DataIngestionServiceModule);

  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));
  const port = 3004
  await app.listen(port);
  console.log('Server running on port:', port)
}
bootstrap();