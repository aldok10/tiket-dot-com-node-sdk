# @aldok10/nestjs-tiket-sdk

NestJS module wrapper for [`@aldok10/tiket-sdk`](../tiket-sdk/README.md) (Tiket.com Corporate API).

This package wires the SDK into NestJS dependency injection so you can inject `TiketHttpService` and resource services directly into your providers/controllers.

## Installation

```bash
npm install @aldok10/nestjs-tiket-sdk @aldok10/tiket-sdk
```

Peer dependency:

- `@nestjs/common` `^9 || ^10 || ^11`

## Quick Start (`forRoot`)

```ts
import { Module } from '@nestjs/common';
import { TiketModule } from '@aldok10/nestjs-tiket-sdk';

@Module({
  imports: [
    TiketModule.forRoot({
      apiHost: 'https://corporate-sandbox.tiket.com',
      clientId: process.env.TIKET_CLIENT_ID!,
      clientSecret: process.env.TIKET_CLIENT_SECRET!,
      corporateId: process.env.TIKET_CORPORATE_ID, // optional
      timeoutMs: 30_000, // optional
    }),
  ],
})
export class AppModule {}
```

## Async Configuration (`forRootAsync`)

### `useFactory`

```ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TiketModule } from '@aldok10/nestjs-tiket-sdk';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TiketModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        apiHost: config.getOrThrow<string>('TIKET_API_HOST'),
        clientId: config.getOrThrow<string>('TIKET_CLIENT_ID'),
        clientSecret: config.get<string>('TIKET_CLIENT_SECRET'),
        corporateId: config.get<string>('TIKET_CORPORATE_ID'),
      }),
    }),
  ],
})
export class AppModule {}
```

### `useClass` / `useExisting`

```ts
import { Injectable, Module } from '@nestjs/common';
import {
  TiketModule,
  type TiketOptionsFactory,
  type TiketModuleOptions,
} from '@aldok10/nestjs-tiket-sdk';

@Injectable()
class TiketConfigService implements TiketOptionsFactory {
  createTiketOptions(): TiketModuleOptions {
    return {
      apiHost: process.env.TIKET_API_HOST!,
      clientId: process.env.TIKET_CLIENT_ID!,
      clientSecret: process.env.TIKET_CLIENT_SECRET,
    };
  }
}

@Module({
  imports: [
    TiketModule.forRootAsync({
      useClass: TiketConfigService,
    }),
  ],
})
export class AppModule {}
```

## Injecting Services

The module exports `TiketHttpService` and all resource services:

```ts
import { Injectable } from '@nestjs/common';
import {
  TiketEmployeeService,
  TiketHttpService,
  TiketOrderService,
} from '@aldok10/nestjs-tiket-sdk';

@Injectable()
export class BookingService {
  constructor(
    private readonly employees: TiketEmployeeService,
    private readonly orders: TiketOrderService,
    private readonly http: TiketHttpService,
  ) {}

  async listEmployees() {
    const [data, err] = await this.employees.list({ page: 1, limit: 10 });
    if (err) throw err;
    return data;
  }
}
```

Available injectable services:

- `TiketHttpService` (low-level HTTP client)
- `TiketRoleService`
- `TiketMasterDataService`
- `TiketEmployeeService`
- `TiketDepartmentService`
- `TiketGroupService`
- `TiketOrderService`
- `TiketTravelPlanService`
- `TiketTravelPolicyService`
- `TiketCostCenterService`
- `TiketCustomFieldService`

## Result and Error Handling

Resource methods return `TiketResult<T>` (`[data, null] | [null, TiketApiError]`), same as `@aldok10/tiket-sdk`.

```ts
const [employee, err] = await this.employees.getDetail('EMP-001');
if (err) {
  // err is TiketApiError (status/code/detail/helpers like isUnauthorized)
  throw err;
}
return employee;
```

See the [SDK README](../tiket-sdk/README.md) for full details on auth, interceptors, adapters, logger, and resource methods.

## Re-exports

This package re-exports `@aldok10/tiket-sdk` (`export * from '@aldok10/tiket-sdk'`), plus:

- `TiketModule`
- `TIKET_MODULE_OPTIONS`
- `TiketModuleAsyncOptions`, `TiketOptionsFactory` (NestJS wrapper types)

This allows importing most SDK types/services from `@aldok10/nestjs-tiket-sdk` when convenient.

## Development (in this workspace)

```bash
# from packages/nestjs-tiket-sdk
npm run typecheck
npm run build
npm run clean
```

## Notes

- This wrapper is intentionally thin: it provides NestJS DI registration for the framework-agnostic SDK.
- `TiketModule.forRootAsync` supports `useFactory`, `useClass`, and `useExisting`.
- Official endpoint docs: https://developers.tiket.com/
