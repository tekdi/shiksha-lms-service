import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  PayloadTooLargeException,
  Type,
  mixin,
} from '@nestjs/common';
import { Observable, catchError, throwError } from 'rxjs';
import { validationConfig } from '../../config/file-validation.config';

/**
 * Turns multer's "File too large" (413, raised by FileInterceptor when the
 * config's maxSizeInBytes is exceeded) into a 400 that states the limit.
 * Must be listed BEFORE FileInterceptor in @UseInterceptors so it wraps it.
 */
export function UploadSizeErrorInterceptor(
  entityType: keyof typeof validationConfig,
): Type<NestInterceptor> {
  @Injectable()
  class MixinInterceptor implements NestInterceptor {
    intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
      return next.handle().pipe(
        catchError((error) => {
          if (error instanceof PayloadTooLargeException) {
            const maxMb = Math.round(
              validationConfig[entityType].maxSizeInBytes / (1024 * 1024),
            );
            return throwError(
              () => new BadRequestException(`File too large. Maximum size is ${maxMb} MB.`),
            );
          }
          return throwError(() => error);
        }),
      );
    }
  }
  return mixin(MixinInterceptor);
}
