import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { tw } from './lib';
import { Provider } from 'react-redux';
import { store } from './src/Store';
import React from 'react';
import { ToastProvider } from 'react-native-toast-notifications';
import { NavigationContainer } from '@react-navigation/native';

import { navigationRef } from './RootNavigation';

export default function App() {
  return (

   

    <Provider store={store}>
      <StatusBar style="auto" />
      {/* <ToastProvider>
        <NavigationContainer ref={navigationRef} >
          <Navigator />
        </NavigationContainer>

      </ToastProvider> */}


    </Provider>
  );
}


