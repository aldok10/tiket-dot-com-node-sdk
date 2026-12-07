import { TiketCostCenterService } from '@aldok10/tiket-sdk/resources/management/cost-center.resource';
import { TiketCustomFieldService } from '@aldok10/tiket-sdk/resources/management/custom-field.resource';
import { TiketDepartmentService } from '@aldok10/tiket-sdk/resources/management/department.resource';
import { TiketEmployeeService } from '@aldok10/tiket-sdk/resources/management/employee.resource';
import { TiketGroupService } from '@aldok10/tiket-sdk/resources/management/group.resource';
import { TiketOrderService } from '@aldok10/tiket-sdk/resources/management/order.resource';
import { TiketTravelPlanService } from '@aldok10/tiket-sdk/resources/management/travel-plan.resource';
import { TiketTravelPolicyService } from '@aldok10/tiket-sdk/resources/management/travel-policy.resource';
import { TiketMasterDataService } from '@aldok10/tiket-sdk/resources/master-data/master-data.resource';
import { TiketRoleService } from '@aldok10/tiket-sdk/resources/master-data/role.resource';
import { TiketHttpClient } from '@aldok10/tiket-sdk/tiket-http.service';
import { TiketSdk } from '@aldok10/tiket-sdk/tiket-sdk';
import { describe, expect, it } from 'vitest';

describe('TiketSdk', () => {
  it.each([
    { name: 'http', key: 'http', cls: TiketHttpClient },
    { name: 'roles', key: 'roles', cls: TiketRoleService },
    { name: 'masterData', key: 'masterData', cls: TiketMasterDataService },
    { name: 'employees', key: 'employees', cls: TiketEmployeeService },
    { name: 'departments', key: 'departments', cls: TiketDepartmentService },
    { name: 'groups', key: 'groups', cls: TiketGroupService },
    { name: 'orders', key: 'orders', cls: TiketOrderService },
    { name: 'travelPlans', key: 'travelPlans', cls: TiketTravelPlanService },
    { name: 'travelPolicies', key: 'travelPolicies', cls: TiketTravelPolicyService },
    { name: 'costCenters', key: 'costCenters', cls: TiketCostCenterService },
    { name: 'customFields', key: 'customFields', cls: TiketCustomFieldService },
  ] as const)('menginisialisasi $name', ({ key, cls }) => {
    const sdk = new TiketSdk({ apiHost: 'https://api.test', clientId: 'cid', accessToken: 't' });
    expect((sdk as any)[key]).toBeInstanceOf(cls);
  });
});
