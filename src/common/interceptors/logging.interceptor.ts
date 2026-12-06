// src/common/interceptors/logging.interceptor.ts

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const res = context.switchToHttp().getResponse();
    const { method, url } = req;
    const inicio = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          const duracion = Date.now() - inicio;
          this.logger.log(`${method} ${url} -> ${res.statusCode} (${duracion}ms)`);
        },
        error: (err: any) => {
          const duracion = Date.now() - inicio;
          const status = err?.status ?? 500;
          this.logger.error(`${method} ${url} -> ${status} (${duracion}ms)`);
        },
      }),
    );
  }
}
