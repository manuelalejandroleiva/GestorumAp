import { StatusBar } from 'expo-status-bar';
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import { tw } from './lib';
import { Provider } from 'react-redux';
import { store } from './src/Store';
import React, { useEffect } from 'react';
import { ToastProvider } from 'react-native-toast-notifications';
import { NavigationContainer } from '@react-navigation/native';
import { ModalPortal } from "react-native-modals";

import { navigationRef } from './RootNavigation';
import Routes from './src/routes/Routes';

export default function App() {
  useEffect(() => {
    const disableBackButtonHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true // this disables the back button
    );

    
    return () => disableBackButtonHandler.remove();
  }, [])
  return (
    <Provider store={store}>
      <StatusBar style="auto" />
      <ToastProvider>
        <NavigationContainer ref={navigationRef} >
          <Routes />
        </NavigationContainer>
        

      </ToastProvider>

      

      <ModalPortal />


    </Provider>
  );
}


