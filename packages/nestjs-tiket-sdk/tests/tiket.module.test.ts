import { TIKET_MODULE_OPTIONS } from '@aldok10/nestjs-tiket-sdk/tiket.constants';
import { TiketModule } from '@aldok10/nestjs-tiket-sdk/tiket.module';
import {
  TiketCostCenterService,
  TiketCustomFieldService,
  TiketDepartmentService,
  TiketEmployeeService,
  TiketGroupService,
  TiketHttpClient,
  TiketHttpService,
  TiketMasterDataService,
  TiketOrderService,
  TiketRoleService,
  TiketTravelPlanService,
  TiketTravelPolicyService,
} from '@aldok10/tiket-sdk';
import { describe, expect, it } from 'vitest';

const resourceTokens = [
  TiketRoleService,
  TiketMasterDataService,
  TiketEmployeeService,
  TiketDepartmentService,
  TiketGroupService,
  TiketOrderService,
  TiketTravelPlanService,
  TiketTravelPolicyService,
  TiketCostCenterService,
  TiketCustomFieldService,
];

const options = { apiHost: 'https://api.test', clientId: 'cid', accessToken: 'tok' };

describe('TiketModule.forRoot', () => {
  it('returns a dynamic module with options, providers, and exports', () => {
    const mod = TiketModule.forRoot(options as any);

    expect(mod.module).toBe(TiketModule);
    expect(mod.exports).toEqual([TiketHttpService, ...resourceTokens]);

    const providers = mod.providers as any[];
    expect(providers[0]).toEqual({ provide: TIKET_MODULE_OPTIONS, useValue: options });

    const httpProvider = providers.find((p) => p.provide === TiketHttpService);
    expect(httpProvider.inject).toEqual([TIKET_MODULE_OPTIONS]);
    const http = httpProvider.useFactory(options);
    expect(http).toBeInstanceOf(TiketHttpClient);

    for (const token of resourceTokens) {
      const p = providers.find((x) => x.provide === token);
      expect(p.inject).toEqual([TiketHttpService]);
      const instance = p.useFactory(http);
      expect(instance).toBeInstanceOf(token);
    }
  });
});

describe('TiketModule.forRootAsync', () => {
  class TestFactory {
    createTiketOptions() {
      return options;
    }
  }

  const cases = [
    {
      name: 'useFactory with inject',
      asyncOptions: {
        imports: ['fake-import'],
        inject: ['DEP'],
        useFactory: (dep: string) => ({ ...options, clientId: dep }),
      },
      assert: (mod: any) => {
        expect(mod.imports).toEqual(['fake-import']);
        const optProvider = mod.providers.find((p: any) => p.provide === TIKET_MODULE_OPTIONS);
        expect(optProvider.inject).toEqual(['DEP']);
        expect(optProvider.useFactory('X').clientId).toBe('X');
      },
    },
    {
      name: 'useFactory without inject/imports defaults',
      asyncOptions: {
        useFactory: () => options,
      },
      assert: (mod: any) => {
        expect(mod.imports).toEqual([]);
        const optProvider = mod.providers.find((p: any) => p.provide === TIKET_MODULE_OPTIONS);
        expect(optProvider.inject).toEqual([]);
        expect(optProvider.useFactory()).toEqual(options);
      },
    },
    {
      name: 'useClass registers class provider and factory',
      asyncOptions: {
        useClass: TestFactory,
      },
      assert: (mod: any) => {
        const optProvider = mod.providers.find(
          (p: any) => p.provide === TIKET_MODULE_OPTIONS && p.useFactory,
        );
        expect(optProvider.inject).toEqual([TestFactory]);
        expect(optProvider.useFactory(new TestFactory())).toEqual(options);

        const classProvider = mod.providers.find((p: any) => p.provide === TestFactory);
        expect(classProvider).toEqual({ provide: TestFactory, useClass: TestFactory });
      },
    },
    {
      name: 'useExisting uses existing provider without registering class',
      asyncOptions: {
        useExisting: TestFactory,
      },
      assert: (mod: any) => {
        const optProvider = mod.providers.find(
          (p: any) => p.provide === TIKET_MODULE_OPTIONS && p.useFactory,
        );
        expect(optProvider.inject).toEqual([TestFactory]);
        expect(optProvider.useFactory(new TestFactory())).toEqual(options);

        const classProvider = mod.providers.find((p: any) => p.provide === TestFactory);
        expect(classProvider).toBeUndefined();
      },
    },
  ];

  it.each(cases)('$name', ({ asyncOptions, assert }) => {
    const mod = TiketModule.forRootAsync(asyncOptions as any);
    expect(mod.module).toBe(TiketModule);
    expect(mod.exports).toEqual([TiketHttpService, ...resourceTokens]);
    assert(mod);
  });

  it('throws when no useFactory/useClass/useExisting is provided', () => {
    expect(() => TiketModule.forRootAsync({} as any)).toThrow(
      'TiketModule.forRootAsync: provide useFactory, useClass, or useExisting',
    );
  });
});
