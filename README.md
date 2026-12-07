# Tiket.com Corporate API SDK

SDK for the [Tiket.com Corporate API](https://developers.tiket.com/) in 2 packages:

- `@aldok10/tiket-sdk` — core/framework-agnostic (Node.js, Express, Fastify, scripts, etc.).
- `@aldok10/nestjs-tiket-sdk` — NestJS wrapper (`TiketModule.forRoot/forRootAsync`, DI, class-interface token).

## Structure

```text
packages/
  tiket-sdk/         # @aldok10/tiket-sdk (no NestJS dependency)
  nestjs-tiket-sdk/  # @aldok10/nestjs-tiket-sdk (NestJS module)
```

Resource grouping follows the developers.tiket.com menu:

- `master-data/`: Roles, Master Data (airlines/car/countries/flight/hotel/train)
- `management/`: Employees, Departments, Groups, Orders, Travel Plan, Travel Policy, Cost Center, Custom Field

## Install / Build (workspace)

```bash
npm install
npm run build
```

## Use in Express / Fastify / Node (without NestJS)

Return format Go-style: `[result, error]`.

```ts
import { TiketSdk } from '@aldok10/tiket-sdk';

const tiket = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: process.env.TIKET_CLIENT_ID!,
  clientSecret: process.env.TIKET_CLIENT_SECRET!,
  corporateId: process.env.TIKET_CORPORATE_ID,
});

const [res, err] = await tiket.employees.list({ page: 1, size: 20 });
if (err) {
  // err.status, err.message, err.code, err.detail, err.body
  // err.isBadRequest (400), err.isUnauthorized (401), err.isForbidden (403), err.isNotFound (404)
  return;
}
console.log(res.data);
```

## Use in NestJS

```ts
import { Module, Injectable } from '@nestjs/common';
import { TiketModule, TiketEmployeeService } from '@aldok10/nestjs-tiket-sdk';

@Module({
  imports: [
    TiketModule.forRoot({
      apiHost: 'https://corporate-sandbox.tiket.com',
      clientId: process.env.TIKET_CLIENT_ID!,
      clientSecret: process.env.TIKET_CLIENT_SECRET!,
      corporateId: process.env.TIKET_CORPORATE_ID,
    }),
  ],
})
export class AppModule {}

@Injectable()
export class HrService {
  constructor(private readonly employees: TiketEmployeeService) {}

  async sync() {
    const [res, err] = await this.employees.list({ page: 1, size: 20 });
    if (err) throw err; // or handle
    return res.data;
  }
}
```

Mock test (class-interface token):

```ts
{ provide: TiketHttpService, useValue: { get: jest.fn().mockResolvedValue([data, null]), post: jest.fn(), put: jest.fn(), patch: jest.fn(), delete: jest.fn(), getAccessToken: jest.fn(), setAccessToken: jest.fn() } }
```

## HTTP client custom / Axios

Default transport: `fetch` (`FetchHttpAdapter`). You can replace the adapter:

```ts
import axios from 'axios';
import { AxiosHttpAdapter, TiketSdk } from '@aldok10/tiket-sdk';

const sdk = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: '...',
  clientSecret: '...',
  adapter: new AxiosHttpAdapter(axios.create({ timeout: 10000 })),
});
```

Built-in interceptors (axios-style): `sdk.http.interceptors.request.use(...)` / `sdk.http.interceptors.response.use(...)`.

## Error handling

- All methods return `Promise<TiketResult<T>>` = `[result, null] | [null, TiketApiError]`.
- `TiketApiError`: `status`, `message`, `code`, `detail`, `body`, helper `isBadRequest/isUnauthorized/isForbidden/isNotFound/isClientError/isServerError`.
- 401 with `clientSecret` (auto token generation): the SDK clears the token and retries once.

## DTO

Request/response DTOs are separated per module/endpoint (`resources/<group>/<module>.dto.ts`) and exported from the package. Reusable pagination metadata: `PaginationMeta` (aliases: `Metadata`, `PaginationMetadata`).
