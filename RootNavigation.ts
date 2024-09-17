import { createRef } from "react";

export const navigationRef = createRef<any>();

export function navigates(name: string, params?: any) {
  navigationRef.current?.navigate(name, params);
}


// Arreglo global para almacenar las rutas visitadas

export function handleGoBack() {
  const state = navigationRef.current?.getRootState();
  const canGoBack = navigationRef.current?.canGoBack();

  if (canGoBack && state?.index > 0) {
    // Retrocede si no estás en la primera página del stack
    navigationRef.current.goBack();
  } else {
    // Si estás en la primera página, opcionalmente maneja la lógica
    console.log("No puedes retroceder más sin volver a la página de inicio.");
  }
}