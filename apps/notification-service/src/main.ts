import { NestFactory } from '@nestjs/core';
import { NotificationServiceModule } from './notification-service.module';

async function bootstrap() {
  const app = await NestFactory.create(NotificationServiceModule);
  const port = 3006
  await app.listen(port);
  console.log('Server running on port:', port)
}
bootstrap();
