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
import type { TiketModuleOptions } from '@aldok10/tiket-sdk/tiket.interfaces';
import { TiketHttpClient } from '@aldok10/tiket-sdk/tiket-http.service';

/** Convenience facade for non-NestJS usage (Express/Fastify/scripts). */
export class TiketSdk {
  readonly http: TiketHttpClient;
  readonly roles: TiketRoleService;
  readonly masterData: TiketMasterDataService;
  readonly employees: TiketEmployeeService;
  readonly departments: TiketDepartmentService;
  readonly groups: TiketGroupService;
  readonly orders: TiketOrderService;
  readonly travelPlans: TiketTravelPlanService;
  readonly travelPolicies: TiketTravelPolicyService;
  readonly costCenters: TiketCostCenterService;
  readonly customFields: TiketCustomFieldService;

  constructor(options: TiketModuleOptions) {
    this.http = new TiketHttpClient(options);
    this.roles = new TiketRoleService(this.http);
    this.masterData = new TiketMasterDataService(this.http);
    this.employees = new TiketEmployeeService(this.http);
    this.departments = new TiketDepartmentService(this.http);
    this.groups = new TiketGroupService(this.http);
    this.orders = new TiketOrderService(this.http);
    this.travelPlans = new TiketTravelPlanService(this.http);
    this.travelPolicies = new TiketTravelPolicyService(this.http);
    this.costCenters = new TiketCostCenterService(this.http);
    this.customFields = new TiketCustomFieldService(this.http);
  }
}
