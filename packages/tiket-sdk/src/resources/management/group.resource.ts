import type {
  AssignEmployeesRequest,
  PaginationParams,
} from '@aldok10/tiket-sdk/resources/common.dto';
import type {
  AssignEmployeesToGroupResponse,
  CreateGroupRequest,
  CreateGroupResponse,
  DeleteGroupResponse,
  GroupDetailResponse,
  GroupsResponse,
  UnassignEmployeesFromGroupResponse,
  UpdateGroupRequest,
  UpdateGroupResponse,
} from '@aldok10/tiket-sdk/resources/management/group.dto';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_API_PREFIX;

export class TiketGroupService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get list of groups.
   * @see https://developers.tiket.com/#tag/Groups/operation/getGroups
   */
  list(query?: PaginationParams & Record<string, unknown>): Promise<TiketResult<GroupsResponse>> {
    return this.http.get<GroupsResponse>(P, '/group', query);
  }

  /**
   * Create a new group.
   * @see https://developers.tiket.com/#tag/Groups/operation/createGroup
   */
  create(body: CreateGroupRequest): Promise<TiketResult<CreateGroupResponse>> {
    return this.http.post<CreateGroupResponse>(P, '/group', body);
  }

  /**
   * Get group details by ID.
   * @see https://developers.tiket.com/#tag/Groups/operation/getGroupDetails
   */
  getById(id: string | number): Promise<TiketResult<GroupDetailResponse>> {
    return this.http.get<GroupDetailResponse>(P, `/group/${encodeURIComponent(String(id))}`);
  }

  /**
   * Update an existing group by ID.
   * @see https://developers.tiket.com/#tag/Groups/operation/updateGroup
   */
  update(id: string | number, body: UpdateGroupRequest): Promise<TiketResult<UpdateGroupResponse>> {
    return this.http.put<UpdateGroupResponse>(P, `/group/${encodeURIComponent(String(id))}`, body);
  }

  /**
   * Delete a group by ID.
   * @see https://developers.tiket.com/#tag/Groups/operation/deleteGroup
   */
  remove(id: string | number): Promise<TiketResult<DeleteGroupResponse>> {
    return this.http.delete<DeleteGroupResponse>(P, `/group/${encodeURIComponent(String(id))}`);
  }

  /**
   * Assign employees to a group.
   * @see https://developers.tiket.com/#tag/Groups/operation/assignEmployeesToGroup
   */
  assignEmployees(
    id: string | number,
    body: AssignEmployeesRequest,
  ): Promise<TiketResult<AssignEmployeesToGroupResponse>> {
    return this.http.post<AssignEmployeesToGroupResponse>(
      P,
      `/group/${encodeURIComponent(String(id))}/assign`,
      body,
    );
  }

  /**
   * Unassign employees from a group.
   * @see https://developers.tiket.com/#tag/Groups/operation/unassignEmployeesFromGroup
   */
  unassignEmployees(
    id: string | number,
    body: AssignEmployeesRequest,
  ): Promise<TiketResult<UnassignEmployeesFromGroupResponse>> {
    return this.http.post<UnassignEmployeesFromGroupResponse>(
      P,
      `/group/${encodeURIComponent(String(id))}/unassign`,
      body,
    );
  }
}
