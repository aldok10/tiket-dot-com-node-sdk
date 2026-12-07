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
import { TIKET_API_PREFIX, TIKET_CORPORATE_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import { describe, expect, it, vi } from 'vitest';

type HttpMock = {
  get: ReturnType<typeof vi.fn>;
  post: ReturnType<typeof vi.fn>;
  put: ReturnType<typeof vi.fn>;
  patch: ReturnType<typeof vi.fn>;
  delete: ReturnType<typeof vi.fn>;
};

function mockHttp(): HttpMock {
  return {
    get: vi.fn().mockResolvedValue([{ ok: true }, null]),
    post: vi.fn().mockResolvedValue([{ ok: true }, null]),
    put: vi.fn().mockResolvedValue([{ ok: true }, null]),
    patch: vi.fn().mockResolvedValue([{ ok: true }, null]),
    delete: vi.fn().mockResolvedValue([{ ok: true }, null]),
  };
}

type Case = {
  name: string;
  make: (http: HttpMock) => any;
  method: string;
  args: any[];
  expected: { verb: keyof HttpMock; args: any[] };
};

const P = TIKET_API_PREFIX;
const CP = TIKET_CORPORATE_API_PREFIX;

const cases: Case[] = [
  // Role
  {
    name: 'Role.listCorporate',
    make: (h) => new TiketRoleService(h as any),
    method: 'listCorporate',
    args: [],
    expected: { verb: 'get', args: [P, '/role/corporate'] },
  },
  {
    name: 'Role.listOrganization',
    make: (h) => new TiketRoleService(h as any),
    method: 'listOrganization',
    args: [],
    expected: { verb: 'get', args: [P, '/role/organization'] },
  },

  // MasterData
  {
    name: 'MasterData.airlines',
    make: (h) => new TiketMasterDataService(h as any),
    method: 'airlines',
    args: [{ page: 1 }],
    expected: { verb: 'get', args: [P, '/master/airlines', { page: 1 }] },
  },
  {
    name: 'MasterData.car',
    make: (h) => new TiketMasterDataService(h as any),
    method: 'car',
    args: [{ q: 'x' }],
    expected: { verb: 'get', args: [P, '/master/car', { q: 'x' }] },
  },
  {
    name: 'MasterData.countries',
    make: (h) => new TiketMasterDataService(h as any),
    method: 'countries',
    args: [undefined],
    expected: { verb: 'get', args: [P, '/master/countries', undefined] },
  },
  {
    name: 'MasterData.flight',
    make: (h) => new TiketMasterDataService(h as any),
    method: 'flight',
    args: [{ search: 'cgk' }],
    expected: { verb: 'get', args: [P, '/master/flight', { search: 'cgk' }] },
  },
  {
    name: 'MasterData.hotel',
    make: (h) => new TiketMasterDataService(h as any),
    method: 'hotel',
    args: [{ search: 'bali' }],
    expected: { verb: 'get', args: [P, '/master/hotel', { search: 'bali' }] },
  },
  {
    name: 'MasterData.train',
    make: (h) => new TiketMasterDataService(h as any),
    method: 'train',
    args: [{ search: 'gmr' }],
    expected: { verb: 'get', args: [P, '/master/train', { search: 'gmr' }] },
  },

  // Employee
  {
    name: 'Employee.list',
    make: (h) => new TiketEmployeeService(h as any),
    method: 'list',
    args: [{ page: 1 }],
    expected: { verb: 'get', args: [P, '/employee', { page: 1 }] },
  },
  {
    name: 'Employee.create',
    make: (h) => new TiketEmployeeService(h as any),
    method: 'create',
    args: [{ fullName: 'A', email: 'a@b.com' }],
    expected: { verb: 'post', args: [P, '/employee', { fullName: 'A', email: 'a@b.com' }] },
  },
  {
    name: 'Employee.getDetail',
    make: (h) => new TiketEmployeeService(h as any),
    method: 'getDetail',
    args: ['a/b'],
    expected: { verb: 'get', args: [P, '/employee/detail/a%2Fb'] },
  },
  {
    name: 'Employee.update',
    make: (h) => new TiketEmployeeService(h as any),
    method: 'update',
    args: [123, { fullName: 'B' }],
    expected: { verb: 'put', args: [P, '/employee/123', { fullName: 'B' }] },
  },
  {
    name: 'Employee.remove',
    make: (h) => new TiketEmployeeService(h as any),
    method: 'remove',
    args: ['99'],
    expected: { verb: 'delete', args: [P, '/employee/99'] },
  },
  {
    name: 'Employee.resendRegistrationLink',
    make: (h) => new TiketEmployeeService(h as any),
    method: 'resendRegistrationLink',
    args: ['id@x'],
    expected: { verb: 'post', args: [P, '/employee/resend-registration-link/id%40x'] },
  },

  // Department
  {
    name: 'Department.list',
    make: (h) => new TiketDepartmentService(h as any),
    method: 'list',
    args: [{ page: 2 }],
    expected: { verb: 'get', args: [P, '/department', { page: 2 }] },
  },
  {
    name: 'Department.create',
    make: (h) => new TiketDepartmentService(h as any),
    method: 'create',
    args: [{ name: 'Eng' }],
    expected: { verb: 'post', args: [P, '/department', { name: 'Eng' }] },
  },
  {
    name: 'Department.getById',
    make: (h) => new TiketDepartmentService(h as any),
    method: 'getById',
    args: [7],
    expected: { verb: 'get', args: [P, '/department/7'] },
  },
  {
    name: 'Department.update',
    make: (h) => new TiketDepartmentService(h as any),
    method: 'update',
    args: [7, { name: 'Eng2' }],
    expected: { verb: 'put', args: [P, '/department/7', { name: 'Eng2' }] },
  },
  {
    name: 'Department.remove',
    make: (h) => new TiketDepartmentService(h as any),
    method: 'remove',
    args: [7],
    expected: { verb: 'delete', args: [P, '/department/7'] },
  },
  {
    name: 'Department.assignEmployees',
    make: (h) => new TiketDepartmentService(h as any),
    method: 'assignEmployees',
    args: [7, { employeeIds: [1] }],
    expected: { verb: 'post', args: [P, '/department/7/assign', { employeeIds: [1] }] },
  },
  {
    name: 'Department.unassignEmployees',
    make: (h) => new TiketDepartmentService(h as any),
    method: 'unassignEmployees',
    args: [7, { employeeIds: [1] }],
    expected: { verb: 'post', args: [P, '/department/7/unassign', { employeeIds: [1] }] },
  },

  // Group
  {
    name: 'Group.list',
    make: (h) => new TiketGroupService(h as any),
    method: 'list',
    args: [{ page: 1 }],
    expected: { verb: 'get', args: [P, '/group', { page: 1 }] },
  },
  {
    name: 'Group.create',
    make: (h) => new TiketGroupService(h as any),
    method: 'create',
    args: [{ name: 'G1' }],
    expected: { verb: 'post', args: [P, '/group', { name: 'G1' }] },
  },
  {
    name: 'Group.getById',
    make: (h) => new TiketGroupService(h as any),
    method: 'getById',
    args: [3],
    expected: { verb: 'get', args: [P, '/group/3'] },
  },
  {
    name: 'Group.update',
    make: (h) => new TiketGroupService(h as any),
    method: 'update',
    args: [3, { name: 'G2' }],
    expected: { verb: 'put', args: [P, '/group/3', { name: 'G2' }] },
  },
  {
    name: 'Group.remove',
    make: (h) => new TiketGroupService(h as any),
    method: 'remove',
    args: [3],
    expected: { verb: 'delete', args: [P, '/group/3'] },
  },
  {
    name: 'Group.assignEmployees',
    make: (h) => new TiketGroupService(h as any),
    method: 'assignEmployees',
    args: [3, { employeeIds: [2] }],
    expected: { verb: 'post', args: [P, '/group/3/assign', { employeeIds: [2] }] },
  },
  {
    name: 'Group.unassignEmployees',
    make: (h) => new TiketGroupService(h as any),
    method: 'unassignEmployees',
    args: [3, { employeeIds: [2] }],
    expected: { verb: 'post', args: [P, '/group/3/unassign', { employeeIds: [2] }] },
  },

  // Order
  {
    name: 'Order.decide',
    make: (h) => new TiketOrderService(h as any),
    method: 'decide',
    args: ['ord/1', { action: 'APPROVE' }],
    expected: { verb: 'patch', args: [CP, '/order/ord%2F1', { action: 'APPROVE' }] },
  },

  // TravelPlan
  {
    name: 'TravelPlan.list',
    make: (h) => new TiketTravelPlanService(h as any),
    method: 'list',
    args: [{ page: 1 }],
    expected: { verb: 'get', args: [P, '/travel-plan', { page: 1 }] },
  },
  {
    name: 'TravelPlan.create',
    make: (h) => new TiketTravelPlanService(h as any),
    method: 'create',
    args: [{ name: 'TP' }],
    expected: { verb: 'post', args: [P, '/travel-plan', { name: 'TP' }] },
  },
  {
    name: 'TravelPlan.getById',
    make: (h) => new TiketTravelPlanService(h as any),
    method: 'getById',
    args: [10],
    expected: { verb: 'get', args: [P, '/travel-plan/10'] },
  },
  {
    name: 'TravelPlan.update',
    make: (h) => new TiketTravelPlanService(h as any),
    method: 'update',
    args: [10, { name: 'TP2' }],
    expected: { verb: 'put', args: [P, '/travel-plan/10', { name: 'TP2' }] },
  },
  {
    name: 'TravelPlan.cancel',
    make: (h) => new TiketTravelPlanService(h as any),
    method: 'cancel',
    args: [10],
    expected: { verb: 'post', args: [P, '/travel-plan/10/cancel'] },
  },
  {
    name: 'TravelPlan.updateDetail',
    make: (h) => new TiketTravelPlanService(h as any),
    method: 'updateDetail',
    args: [10, { products: {} }],
    expected: { verb: 'patch', args: [P, '/travel-plan/10/detail', { products: {} }] },
  },
  {
    name: 'TravelPlan.createDetail',
    make: (h) => new TiketTravelPlanService(h as any),
    method: 'createDetail',
    args: [10, { products: {} }],
    expected: { verb: 'post', args: [P, '/travel-plan/10/detail', { products: {} }] },
  },

  // TravelPolicy
  {
    name: 'TravelPolicy.list',
    make: (h) => new TiketTravelPolicyService(h as any),
    method: 'list',
    args: [{ page: 1 }],
    expected: { verb: 'get', args: [CP, '/travel-policy', { page: 1 }] },
  },
  {
    name: 'TravelPolicy.create',
    make: (h) => new TiketTravelPolicyService(h as any),
    method: 'create',
    args: [{ name: 'P' }],
    expected: { verb: 'post', args: [CP, '/travel-policy', { name: 'P' }] },
  },
  {
    name: 'TravelPolicy.getById',
    make: (h) => new TiketTravelPolicyService(h as any),
    method: 'getById',
    args: [5],
    expected: { verb: 'get', args: [CP, '/travel-policy/5'] },
  },
  {
    name: 'TravelPolicy.update',
    make: (h) => new TiketTravelPolicyService(h as any),
    method: 'update',
    args: [5, { name: 'P2' }],
    expected: { verb: 'put', args: [CP, '/travel-policy/5', { name: 'P2' }] },
  },
  {
    name: 'TravelPolicy.remove',
    make: (h) => new TiketTravelPolicyService(h as any),
    method: 'remove',
    args: [5],
    expected: { verb: 'delete', args: [CP, '/travel-policy/5'] },
  },
  {
    name: 'TravelPolicy.assign',
    make: (h) => new TiketTravelPolicyService(h as any),
    method: 'assign',
    args: [5, { employeeIds: ['1'] }],
    expected: { verb: 'post', args: [CP, '/travel-policy/5/assign', { employeeIds: ['1'] }] },
  },
  {
    name: 'TravelPolicy.unassign',
    make: (h) => new TiketTravelPolicyService(h as any),
    method: 'unassign',
    args: [5, { employeeIds: ['1'] }],
    expected: { verb: 'post', args: [CP, '/travel-policy/5/unassign', { employeeIds: ['1'] }] },
  },

  // CostCenter
  {
    name: 'CostCenter.list',
    make: (h) => new TiketCostCenterService(h as any),
    method: 'list',
    args: [{ page: 1 }],
    expected: { verb: 'get', args: [CP, '/cost-center', { page: 1 }] },
  },
  {
    name: 'CostCenter.create',
    make: (h) => new TiketCostCenterService(h as any),
    method: 'create',
    args: [{ name: 'CC' }],
    expected: { verb: 'post', args: [CP, '/cost-center', { name: 'CC' }] },
  },
  {
    name: 'CostCenter.getById',
    make: (h) => new TiketCostCenterService(h as any),
    method: 'getById',
    args: [8],
    expected: { verb: 'get', args: [CP, '/cost-center/8'] },
  },
  {
    name: 'CostCenter.update',
    make: (h) => new TiketCostCenterService(h as any),
    method: 'update',
    args: [8, { name: 'CC2' }],
    expected: { verb: 'put', args: [CP, '/cost-center/8', { name: 'CC2' }] },
  },
  {
    name: 'CostCenter.remove',
    make: (h) => new TiketCostCenterService(h as any),
    method: 'remove',
    args: [8],
    expected: { verb: 'delete', args: [CP, '/cost-center/8'] },
  },

  // CustomField
  {
    name: 'CustomField.list',
    make: (h) => new TiketCustomFieldService(h as any),
    method: 'list',
    args: [{ page: 1 }],
    expected: { verb: 'get', args: [P, '/custom-field', { page: 1 }] },
  },
];

describe('resource services', () => {
  it.each(cases)(
    '$name delegates to http.$expected.verb with correct arguments',
    async ({ make, method, args, expected }) => {
      const http = mockHttp();
      const svc = make(http);
      const res = await svc[method](...args);
      expect(http[expected.verb]).toHaveBeenCalledTimes(1);
      expect(http[expected.verb]).toHaveBeenCalledWith(...expected.args);
      expect(res).toEqual([{ ok: true }, null]);
    },
  );
});
