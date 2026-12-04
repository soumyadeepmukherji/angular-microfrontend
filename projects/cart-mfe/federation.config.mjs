import {
  shareAll,
  withNativeFederation,
  fromPackageJson,
  mappingsFromWorkspace,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'cartMfe',

  exposes: {
    './Component': './projects/cart-mfe/src/app/app.ts',
    './Routes': './projects/cart-mfe/src/app/cart.routes.ts'
  },

  //shareScope: autoShareScope({level: 'minor'}),

  // shared: fromPackageJson().patch(['@angular/*'], { includeSecondaries: { keepAll: true } }),
  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    })
  },

  //sharedMappings: mappingsFromWorkspace({ singleton: true }).filter(['@my-org/*']).get(),
  sharedMappings: mappingsFromWorkspace({
    singleton: true,
    strictVersion: true
  }).only(['shop-core']),

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],

  // Please read our docs about configuring native federation:
  // https://native-federation.com/docs/v4/angular-adapter/configuration/

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});
