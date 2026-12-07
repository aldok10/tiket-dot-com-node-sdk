import { TIKET_MODULE_OPTIONS } from '@aldok10/nestjs-tiket-sdk/tiket.constants';
import type {
  TiketModuleAsyncOptions,
  TiketOptionsFactory,
} from '@aldok10/nestjs-tiket-sdk/tiket.interfaces';
import { type DynamicModule, Module, type Provider } from '@nestjs/common';
import {
  TiketCostCenterService,
  TiketCustomFieldService,
  TiketDepartmentService,
  TiketEmployeeService,
  TiketGroupService,
  TiketHttpClient,
  TiketHttpService,
  TiketMasterDataService,
  type TiketModuleOptions,
  TiketOrderService,
  TiketRoleService,
  TiketTravelPlanService,
  TiketTravelPolicyService,
} from '../../tiket-sdk/src';

const HTTP_PROVIDER: Provider = {
  provide: TiketHttpService,
  useFactory: (options: TiketModuleOptions) => new TiketHttpClient(options),
  inject: [TIKET_MODULE_OPTIONS],
};

function resource(token: new (http: TiketHttpService) => unknown): Provider {
  return {
    provide: token,
    useFactory: (http: TiketHttpService) => new token(http),
    inject: [TiketHttpService],
  };
}

const MASTER_DATA_RESOURCES = [TiketRoleService, TiketMasterDataService];
const MANAGEMENT_RESOURCES = [
  TiketEmployeeService,
  TiketDepartmentService,
  TiketGroupService,
  TiketOrderService,
  TiketTravelPlanService,
  TiketTravelPolicyService,
  TiketCostCenterService,
  TiketCustomFieldService,
];

const RESOURCE_PROVIDERS: Provider[] = [...MASTER_DATA_RESOURCES, ...MANAGEMENT_RESOURCES].map(
  resource,
);
const PROVIDERS: Provider[] = [HTTP_PROVIDER, ...RESOURCE_PROVIDERS];
const EXPORTS = [TiketHttpService, ...MASTER_DATA_RESOURCES, ...MANAGEMENT_RESOURCES];

@Module({})
export class TiketModule {
  static forRoot(options: TiketModuleOptions): DynamicModule {
    return {
      module: TiketModule,
      providers: [{ provide: TIKET_MODULE_OPTIONS, useValue: options }, ...PROVIDERS],
      exports: [...EXPORTS],
    };
  }

  static forRootAsync(options: TiketModuleAsyncOptions): DynamicModule {
    return {
      module: TiketModule,
      imports: options.imports ?? [],
      providers: [...this.createAsyncProviders(options), ...PROVIDERS],
      exports: [...EXPORTS],
    };
  }

  private static createAsyncProviders(options: TiketModuleAsyncOptions): Provider[] {
    if (options.useFactory) {
      return [
        {
          provide: TIKET_MODULE_OPTIONS,
          useFactory: options.useFactory,
          inject: options.inject ?? [],
        },
      ];
    }

    const useExisting = options.useExisting ?? options.useClass;
    if (!useExisting) {
      throw new Error('TiketModule.forRootAsync: provide useFactory, useClass, or useExisting');
    }

    const providers: Provider[] = [
      {
        provide: TIKET_MODULE_OPTIONS,
        useFactory: (factory: TiketOptionsFactory) => factory.createTiketOptions(),
        inject: [useExisting],
      },
    ];
    if (options.useClass) {
      providers.push({ provide: options.useClass, useClass: options.useClass });
    }
    return providers;
  }
}
