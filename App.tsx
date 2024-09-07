import { StatusBar } from 'expo-status-bar';
<<<<<<< HEAD
import { StyleSheet, Text, View } from 'react-native';
import { tw } from './lib';
import { Provider } from 'react-redux';
import { store } from './src/Store';
import React from 'react';
=======
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import { tw } from './lib';
import { Provider } from 'react-redux';
import { store } from './src/Store';
import React, { useEffect } from 'react';
>>>>>>> feature/FacialEmployee
import { ToastProvider } from 'react-native-toast-notifications';
import { NavigationContainer } from '@react-navigation/native';
import { ModalPortal } from "react-native-modals";

import { navigationRef } from './RootNavigation';
import Routes from './src/routes/Routes';

export default function App() {
<<<<<<< HEAD
=======
  useEffect(() => {
    const disableBackButtonHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true // this disables the back button
    );

    
    return () => disableBackButtonHandler.remove();
  }, [])
>>>>>>> feature/FacialEmployee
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


