import { describe, expect, it } from 'vitest';
import * as sdk from '../src/index';

describe('index barrel exports', () => {
  it.each([
    'TiketHttpService',
    'TiketHttpClient',
    'TiketApiError',
    'DefaultTiketRequestIdentity',
    'FetchHttpAdapter',
    'AxiosHttpAdapter',
    'TIKET_API_PREFIX',
    'TIKET_CORPORATE_API_PREFIX',
    'TiketSdk',
    'TiketRoleService',
    'TiketMasterDataService',
    'TiketEmployeeService',
    'TiketDepartmentService',
    'TiketGroupService',
    'TiketOrderService',
    'TiketTravelPlanService',
    'TiketTravelPolicyService',
    'TiketCostCenterService',
    'TiketCustomFieldService',
    'noopLogger',
  ])('export %s tersedia', (name) => {
    expect((sdk as any)[name]).toBeDefined();
  });
});
