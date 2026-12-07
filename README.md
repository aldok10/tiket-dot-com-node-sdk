# Tiket.com Corporate API SDK

TypeScript SDK for the [Tiket.com Corporate API](https://developers.tiket.com/).

This repo provides two npm packages:

| Package                     | Use when                                                            | npm                                                            |
| --------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------- |
| `@aldok10/tiket-sdk`        | Node.js / TypeScript app (Express, Fastify, scripts, workers, etc.) | [npm](https://www.npmjs.com/package/@aldok10/tiket-sdk)        |
| `@aldok10/nestjs-tiket-sdk` | NestJS app (DI module + injectable services)                        | [npm](https://www.npmjs.com/package/@aldok10/nestjs-tiket-sdk) |

## Features

- Typed API resources for Tiket.com Corporate endpoints
- Go-style result handling: `[result, error]` (no throw for normal API errors)
- Default `fetch` transport, optional Axios adapter
- Request/response interceptors
- Automatic token refresh retry on `401` (when `clientSecret` is configured)

## Installation

### Node.js / TypeScript

```bash
npm install @aldok10/tiket-sdk
```

### NestJS

```bash
npm install @aldok10/nestjs-tiket-sdk @aldok10/tiket-sdk
```

## Quick Start (Node.js)

```ts
import { TiketSdk } from '@aldok10/tiket-sdk';

const tiket = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: process.env.TIKET_CLIENT_ID!,
  clientSecret: process.env.TIKET_CLIENT_SECRET!,
  corporateId: process.env.TIKET_CORPORATE_ID, // optional, depends on endpoint
});

const [res, err] = await tiket.employees.list({ page: 1, size: 20 });

if (err) {
  console.error(err.status, err.message, err.code);
  return;
}

console.log(res.data);
```

## Quick Start (NestJS)

```ts
import { Injectable, Module } from '@nestjs/common';
import { TiketEmployeeService, TiketModule } from '@aldok10/nestjs-tiket-sdk';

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
    if (err) throw err; // or handle manually
    return res.data;
  }
}
```

## Result & Error Handling

All SDK methods return `Promise<TiketResult<T>>`:

```ts
type TiketResult<T> = [T, null] | [null, TiketApiError];
```

Example:

```ts
const [res, err] = await tiket.employees.list({ page: 1, size: 20 });

if (err) {
  // Common fields
  console.error(err.status);   // HTTP status
  console.error(err.message);  // error message
  console.error(err.code);     // API error code (if available)
  console.error(err.detail);   // detail (if available)
  console.error(err.body);     // raw response body

  // Helpers
  if (err.isUnauthorized) {
    // 401
  }
  if (err.isNotFound) {
    // 404
  }
  return;
}

console.log(res.data);
```

Notes:

- API errors are returned as `err` (not thrown) by default.
- If `clientSecret` is configured and a request gets `401`, the SDK clears token and retries once.

## Available Resources

The SDK is grouped to match Tiket.com Corporate API areas:

- **Master Data**: roles, airlines, car, countries, flight, hotel, train
- **Management**: employees, departments, groups, orders, travel plan, travel policy, cost center, custom field

Examples:

```ts
const [roles] = await tiket.roles.listCorporate();
const [employees] = await tiket.employees.list({ page: 1, size: 20 });
const [departments] = await tiket.departments.list({ page: 1, size: 20 });
const [decision] = await tiket.orders.decide('ORDER_ID', { status: 'APPROVED' });
```

## Axios Adapter (Optional)

Default transport uses `fetch`. You can use Axios instead:

```ts
import axios from 'axios';
import { AxiosHttpAdapter, TiketSdk } from '@aldok10/tiket-sdk';

const tiket = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: process.env.TIKET_CLIENT_ID!,
  clientSecret: process.env.TIKET_CLIENT_SECRET!,
  adapter: new AxiosHttpAdapter(axios.create({ timeout: 10000 })),
});
```

## Interceptors

```ts
tiket.http.interceptors.request.use((config) => {
  // modify request config
  return config;
});

tiket.http.interceptors.response.use((response) => {
  // inspect/transform response
  return response;
});
```

## NestJS Mocking (Tests)

Use class tokens for easy mocking:

```ts
{
  provide: TiketEmployeeService,
  useValue: {
    list: jest.fn().mockResolvedValue([{ data: [] }, null]),
  },
}
```

## Local Development (This Repo)

```bash
npm install
npm run build
npm run typecheck
npm run check
```

Workspace packages:

- `packages/tiket-sdk`
- `packages/nestjs-tiket-sdk`

## License

MIT
