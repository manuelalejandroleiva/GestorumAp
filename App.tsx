import { StatusBar } from 'expo-status-bar';
import { Alert, BackHandler } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/Store';
import React, { useEffect, useState } from 'react';
import { ToastProvider } from 'react-native-toast-notifications';
import { NavigationContainer } from '@react-navigation/native';
import { ModalPortal } from "react-native-modals";

import { navigationRef } from './RootNavigation';
import Routes from './src/routes/Routes';
import NetInfo from '@react-native-community/netinfo';

export default function App() {
  const [isConnected, setConnected] = useState(true);

  const [appLoaded, setAppLoaded] = useState(false);

  useEffect(() => {
    const disableBackButtonHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true // Desactiva el botón de retroceso
    );

    return () => {
      disableBackButtonHandler.remove();
    };
  }, []);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setConnected(state.isConnected as boolean);

      if (!state.isConnected) {
        Alert.alert("Error", "No hay conexión a Internet.");
      } 
    });

    // Marcar la aplicación como cargada
    setAppLoaded(true);

    return () => {
      unsubscribe();
    };
  }, [appLoaded]);

  return (
    <Provider store={store}>
      <StatusBar style="auto" />
      <ToastProvider>
        <NavigationContainer ref={navigationRef}>
          <Routes />
        </NavigationContainer>
      </ToastProvider>
      <ModalPortal />
    </Provider>
  );
}