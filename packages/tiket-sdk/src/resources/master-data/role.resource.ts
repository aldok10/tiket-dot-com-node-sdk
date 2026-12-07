import type {
  CorporateRolesResponse,
  OrganizationRolesResponse,
} from '@aldok10/tiket-sdk/resources/master-data/role.dto';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_API_PREFIX;

export class TiketRoleService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get corporate roles.
   * @see https://developers.tiket.com/#tag/Roles/operation/getCorporateRoles
   */
  listCorporate(): Promise<TiketResult<CorporateRolesResponse>> {
    return this.http.get<CorporateRolesResponse>(P, '/role/corporate');
  }

  /**
   * Get organization roles.
   * @see https://developers.tiket.com/#tag/Roles/operation/getOrganizationRoles
   */
  listOrganization(): Promise<TiketResult<OrganizationRolesResponse>> {
    return this.http.get<OrganizationRolesResponse>(P, '/role/organization');
  }
}
