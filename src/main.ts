import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
  Logger.log(`Application is running on: ${await app.getUrl()}`);
  Logger.log(`Listening on port: ${process.env.PORT ?? 3000}`);
  Logger.log(`Environment: ${process.env.NODE_ENV}`);
}
bootstrap();
