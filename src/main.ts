// src/main.ts

//import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const origenesPermitidos = configService
    .get<string>('CORS_ORIGINS', '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.enableCors({
    origin: (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void,
    ) => {
      // !origin permite clientes sin navegador como Thunder Client, Postman o curl
      if (!origin || origenesPermitidos.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`Origen no permitido por CORS: ${origin}`));
      }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400,
  });

  const { httpAdapter } = app.get(HttpAdapterHost);

  app.useGlobalPipes(new ValidationPipe(
    { whitelist: true, transform: true }));
  app.useGlobalFilters(new PrismaExceptionFilter(httpAdapter));


    const config = new DocumentBuilder()
    .setTitle('API Clínica Salud Integral')
    .setDescription(
      'Documentación interactiva para la gestión de pacientes, médicos, citas y autenticación JWT',
    )
    .setVersion('1.3')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
      customJsStr: `
      setInterval(() => {
        const auth = localStorage.getItem('authorized');
        const topbar = document.querySelector('.topbar-wrapper');
        if (!topbar) return;
        let badge = document.getElementById('user-session-badge');
        if (!badge) {
          badge = document.createElement('span');
          badge.id = 'user-session-badge';
          badge.style.cssText = 'color:#fff;margin-left:auto;font-family:sans-serif;font-size:13px;background:#1b1b1b;padding:6px 12px;border-radius:6px;';
          topbar.appendChild(badge);
        }
        if (auth) {
          try {
            const parsed = JSON.parse(auth);
            const token = parsed.bearer?.value;
            const payload = JSON.parse(atob(token.split('.')[1]));
            badge.style.color = '#49cc90'; // Verde oficial del botón Authorize
            badge.style.border = '1px solid #49cc90'; // Opcional: borde verde a juego
            badge.textContent = '👤 ' + (payload.ecorreo || payload.sub) + ' (' + payload.role + ')';
            return;
          } catch (e) {}
        }
        badge.style.color = '#fff';
        badge.style.border = 'none';
        badge.textContent = '🔒 No autenticado';
      }, 1000);
    `,
  });

  //await app.listen(process.env.PORT ?? 3000);
  await app.listen(configService.get<number>('PORT', 3000));

}
void bootstrap();
