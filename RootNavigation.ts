import { createRef } from "react";

export const navigationRef = createRef<any>();

export function navigates(name: string, params?: any) {
  navigationRef.current?.navigate(name, params);
}


export function goBack() {
  const state = navigationRef.current?.getRootState();
  const canGoBack = navigationRef.current?.canGoBack();

  if (canGoBack) {
    navigationRef.current.goBack();
  } else if (state?.routes?.length > 0) {
    const rootRoute = state.routes[0];
    if (rootRoute.state && rootRoute.state.index > 0) {
      // Navigate to the top screen of the root stack if there are nested navigators
      navigationRef.current?.navigate(rootRoute.name);
    } else {
      // Otherwise, navigate to the root of the app
      navigationRef.current?.navigate('Inicio');
    }
  }
}