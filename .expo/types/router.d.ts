/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/` | `/(modals)` | `/(modals)/player` | `/(tabs)` | `/(tabs)/` | `/(tabs)/favorites` | `/(tabs)/profile` | `/(tabs)/styles` | `/_sitemap` | `/favorites` | `/player` | `/profile` | `/styles`;
      DynamicRoutes: never;
      DynamicRouteTemplate: never;
    }
  }
}
