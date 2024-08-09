import React, { createContext, useContext, useEffect, useState } from 'react';
import { Camera } from 'expo-camera';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface CameraContextType {
  hasPermission: boolean | null;
  requestPermissions: () => Promise<void>;
}

const CameraContext = createContext<CameraContextType | undefined>(undefined);

export const CameraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const getCameraPermissions = async () => {
      const storedPermission = await AsyncStorage.getItem('cameraPermission');
      if (storedPermission === 'granted') {
        setHasPermission(true);
      } else {
        const { status } = await Camera.requestCameraPermissionsAsync();
        setHasPermission(status === 'granted');
        await AsyncStorage.setItem('cameraPermission', status);
      }
    };

    getCameraPermissions();
  }, []);

  const requestPermissions = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
    await AsyncStorage.setItem('cameraPermission', status);
  };

  return (
    <CameraContext.Provider value={{ hasPermission, requestPermissions }}>
      {children}
    </CameraContext.Provider>
  );
};

export const useCamera = () => {
  const context = useContext(CameraContext);
  if (!context) {
    throw new Error('useCamera must be used within a CameraProvider');
  }
  return context;
};