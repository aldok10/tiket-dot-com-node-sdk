# @aldok10/tiket-sdk

A framework-agnostic TypeScript/Node.js SDK for the [Tiket.com Corporate API](https://developers.tiket.com/).

It provides an HTTP client, token authentication, transport adapters (`fetch`/`axios`), interceptors, and typed resource services for Master Data and Management endpoints.

## Installation

```bash
npm install @aldok10/tiket-sdk
```

Notes:

- Runtime target: Node.js (uses built-in Node 18+ `fetch`, or a custom adapter).
- The package ships TypeScript types (`dist/index.d.ts`).

## Quick Start

```ts
import { TiketSdk } from '@aldok10/tiket-sdk';

const tiket = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: process.env.TIKET_CLIENT_ID!,
  clientSecret: process.env.TIKET_CLIENT_SECRET!,
  corporateId: process.env.TIKET_CORPORATE_ID, // optional, depends on endpoint
});

const [employees, err] = await tiket.employees.list({ page: 1, limit: 10 });
if (err) {
  console.error(err.message, err.status, err.code, err.detail);
  return;
}

console.log(employees);
```

## Key Concepts

### 1) Return pattern: `TiketResult<T>`

All resource methods return a tuple:

```ts
type TiketResult<T> = [T, null] | [null, TiketApiError];
```

Example:

```ts
const [data, err] = await tiket.departments.getById('123');
if (err) {
  // handle error
  return;
}
// data is safe to use
```

This pattern makes error handling explicit (easy for both humans and AI agents).

### 2) Error: `TiketApiError`

On failure, `err` is a `TiketApiError`:

- `err.message`: error message.
- `err.status`: HTTP status (`0` for local/network/configuration errors).
- `err.code` / `err.detail`: extracted from the API error body when available.
- Helpers: `isBadRequest`, `isUnauthorized`, `isForbidden`, `isNotFound`, `isClientError`, `isServerError`.

```ts
const [order, err] = await tiket.orders.decide(1001, { status: 'approved' });
if (err) {
  if (err.isUnauthorized) {
    // token invalid/expired (SDK also auto-retries once when using clientSecret)
  }
  throw err;
}
```

### 3) Authentication

Auth options:

- `clientSecret` provided: the SDK calls `POST /api/auth/generate` automatically when a token is needed, then caches the token in memory.
- `accessToken` provided: the SDK uses the static token (no automatic token generation).
- `setAccessToken(token)`: manually set/refresh the token.

Default behavior:

- Default headers include `X-Client-ID`, `X-Request-ID`, `X-Timestamp`, and `X-Corporate-ID` (when provided).
- When an auth-enabled request receives `401` and the SDK uses `clientSecret` (not a static `accessToken`), the SDK regenerates the token and retries once.

## Configuration Options

```ts
import type { TiketModuleOptions } from '@aldok10/tiket-sdk';

const options: TiketModuleOptions = {
  apiHost: 'https://corporate-sandbox.tiket.com', // required, no trailing slash
  clientId: '...', // required
  corporateId: '...', // optional
  clientSecret: '...', // required if no accessToken
  accessToken: '...', // optional (static token)
  timeoutMs: 30_000, // default: 30000
  // adapter: new FetchHttpAdapter(),              // default
  // logger: consoleLikeLogger,                    // default: no-op
};
```

## Resource API

Access resources through the `TiketSdk` instance:

| Property         | Service                    | Example methods                                                                                       |
| ---------------- | -------------------------- | ----------------------------------------------------------------------------------------------------- |
| `roles`          | `TiketRoleService`         | `listCorporate()`, `listOrganization()`                                                               |
| `masterData`     | `TiketMasterDataService`   | `airlines()`, `car()`, `countries()`, `flight()`, `hotel()`, `train()`                                |
| `employees`      | `TiketEmployeeService`     | `list()`, `create()`, `getDetail()`, `update()`, `remove()`, `resendRegistrationLink()`               |
| `departments`    | `TiketDepartmentService`   | `list()`, `create()`, `getById()`, `update()`, `remove()`, `assignEmployees()`, `unassignEmployees()` |
| `groups`         | `TiketGroupService`        | `list()`, `create()`, `getById()`, `update()`, `remove()`, `assignEmployees()`, `unassignEmployees()` |
| `orders`         | `TiketOrderService`        | `decide(orderId, body)`                                                                               |
| `travelPlans`    | `TiketTravelPlanService`   | `list()`, `create()`, `getById()`, `update()`, `cancel()`, `updateDetail()`, `createDetail()`         |
| `travelPolicies` | `TiketTravelPolicyService` | `list()`, `create()`, `getById()`, `update()`, `remove()`, `assign()`, `unassign()`                   |
| `costCenters`    | `TiketCostCenterService`   | `list()`, `create()`, `getById()`, `update()`, `remove()`                                             |
| `customFields`   | `TiketCustomFieldService`  | `list()`                                                                                              |

> Method names and DTOs follow the source under `src/resources/**`. For full signatures, refer to the package type definitions/exports (`index.d.ts` / source).

### Usage Examples

```ts
// Master data
const [countries, countriesErr] = await tiket.masterData.countries({ page: 1, limit: 50 });

// Employee
const [created, createErr] = await tiket.employees.create({
  // ...fields based on CreateEmployeeRequest
});

// Department
const [dept, deptErr] = await tiket.departments.getById(10);

// Travel policy
const [policies, policyErr] = await tiket.travelPolicies.list({ page: 1, limit: 20 });
```

## Interceptors

`TiketHttpClient` (accessible via `tiket.http`) supports request/response interceptors.

```ts
const sdk = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: '...',
  clientSecret: '...',
});

sdk.http.interceptors.request.use(async (config) => {
  // example: add a custom header
  return {
    ...config,
    headers: {
      ...config.headers,
      'X-Debug': '1',
    },
  };
});

sdk.http.interceptors.response.use(async (response) => {
  // example: inspect response
  return response;
});
```

## Custom Adapter (Axios / other HTTP clients)

The default transport uses `FetchHttpAdapter`. For Axios, use `AxiosHttpAdapter`.

```ts
import axios from 'axios';
import { TiketSdk, AxiosHttpAdapter } from '@aldok10/tiket-sdk';

const sdk = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: process.env.TIKET_CLIENT_ID!,
  clientSecret: process.env.TIKET_CLIENT_SECRET!,
  adapter: new AxiosHttpAdapter(axios.create()),
});
```

You can also implement your own adapter by extending `TiketHttpAdapter`:

```ts
import {
  TiketHttpAdapter,
  type TiketRequestConfig,
  type TiketTransportResponse,
} from '@aldok10/tiket-sdk';

class MyAdapter extends TiketHttpAdapter {
  async request<T>(config: TiketRequestConfig): Promise<TiketTransportResponse<T>> {
    // implement transport
    return { status: 200, data: {} as T, headers: {} };
  }
}
```

## Logger

The SDK accepts an optional logger (`debug/info/warn/error`). Default: no-op.

```ts
import { TiketSdk } from '@aldok10/tiket-sdk';

const sdk = new TiketSdk({
  apiHost: 'https://corporate-sandbox.tiket.com',
  clientId: '...',
  clientSecret: '...',
  logger: {
    debug: (msg, meta) => console.debug(msg, meta),
    info: (msg, meta) => console.info(msg, meta),
    warn: (msg, meta) => console.warn(msg, meta),
    error: (msg, meta) => console.error(msg, meta),
  },
});
```

## Low-level HTTP Access

If an endpoint is not wrapped by a resource yet, use `sdk.http` directly:

```ts
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk';

const [data, err] = await sdk.http.get(TIKET_API_PREFIX, '/some-endpoint', { page: 1 });
const [created, createErr] = await sdk.http.post(TIKET_API_PREFIX, '/some-endpoint', {
  foo: 'bar',
});
```

Available methods: `get`, `post`, `put`, `patch`, `delete`, `request` (low-level config), `getAccessToken`, `setAccessToken`.

## Key Exports

- `TiketSdk` (main facade)
- `TiketHttpClient`, `TiketHttpService`, `TiketApiError`
- `FetchHttpAdapter`, `AxiosHttpAdapter`
- `TIKET_API_PREFIX`, `TIKET_CORPORATE_API_PREFIX`
- Request/response DTOs and types (`export *` from `tiket.interfaces` and `resources/**/*.dto`)
- Resource service classes (`TiketEmployeeService`, etc.)

## Development (in this workspace)

```bash
# from packages/tiket-sdk
npm run typecheck
npm run build
npm run clean
```

## Notes

- This SDK is framework-agnostic. For NestJS integration, use the separate `@aldok10/nestjs-tiket-sdk` wrapper package in this workspace.
- Official endpoint docs: https://developers.tiket.com/
