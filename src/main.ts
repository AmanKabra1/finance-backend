import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());

  // 🔥 Swagger Config
  const config = new DocumentBuilder()
    .setTitle('Finance Backend API')
    .setDescription('Finance Dashboard Backend with RBAC')
    .setVersion('1.0')
    .addBearerAuth() // ⭐ JWT Support
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // 👉 http://localhost:3000/api

  await app.listen(3000);
  console.log(`Server is running on http://localhost:${process.env.PORT || 3000}`);
}
bootstrap();