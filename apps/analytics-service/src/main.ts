import { NestFactory } from '@nestjs/core';
import { AnalyticsServiceModule } from './analytics-service.module';

async function bootstrap() {
  const app = await NestFactory.create(AnalyticsServiceModule);
  const port = 3003
  await app.listen(port);
  console.log('Server running on port:', port)
}
bootstrap();
