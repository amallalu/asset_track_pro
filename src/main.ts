import { NestFactory }
from '@nestjs/core';

import { AppModule }
from './app.module';

import {

  SwaggerModule,
  DocumentBuilder,

} from '@nestjs/swagger';

async function bootstrap() {

  const app =
    await NestFactory.create(
      AppModule
    );

  // GLOBAL API PREFIX

  app.setGlobalPrefix(
    'api/v1'
  );

  // CORS

  app.enableCors({

    origin:
      'http://localhost:3000',

    credentials:true,
  });

  // SWAGGER

  const config =
    new DocumentBuilder()

      .setTitle(
        'AssetTrack API'
      )

      .setDescription(
        'Asset Management System API'
      )

      .setVersion('1.0')

      .build();

  const document =
    SwaggerModule.createDocument(

      app,
      config,
    );

  SwaggerModule.setup(

    'api/docs',

    app,

    document,
  );

  // START SERVER

  await app.listen(5000);

  console.log(

    '🚀 Backend Running On http://localhost:5000'
  );

  console.log(

    '📘 Swagger Running On http://localhost:5000/api/docs'
  );

  console.log(

    '✅ API PREFIX → /api/v1'
  );
}

bootstrap();