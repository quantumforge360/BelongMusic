/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/` | `/(modals)` | `/(modals)/player` | `/(tabs)` | `/(tabs)/` | `/(tabs)/favorites` | `/(tabs)/profile` | `/(tabs)/profile/styles` | `/(tabs)/profile/types` | `/_sitemap` | `/favorites` | `/player` | `/profile` | `/profile/styles` | `/profile/types`;
      DynamicRoutes: never;
      DynamicRouteTemplate: never;
    }
  }
}
