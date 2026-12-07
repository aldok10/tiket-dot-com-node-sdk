import type { TiketModuleOptions } from '@aldok10/tiket-sdk';
import type { ModuleMetadata, Type } from '@nestjs/common';

export interface TiketOptionsFactory {
  createTiketOptions(): Promise<TiketModuleOptions> | TiketModuleOptions;
}

export interface TiketModuleAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  // biome-ignore lint/suspicious/noExplicitAny: matches NestJS provider inject/factory signature
  inject?: any[];
  // biome-ignore lint/suspicious/noExplicitAny: matches NestJS provider inject/factory signature
  useFactory?: (...args: any[]) => Promise<TiketModuleOptions> | TiketModuleOptions;
  useClass?: Type<TiketOptionsFactory>;
  useExisting?: Type<TiketOptionsFactory>;
}
