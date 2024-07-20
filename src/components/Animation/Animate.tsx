import { View, Text, Animated, Easing, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import { tw } from '@/lib'; // Suponiendo que `tw` es una función de utilidad para estilos

//@ts-ignore
const Animate = ({ children, left, leftP, duration }) => {
  const windowWidth = Dimensions.get('window').width; // Obtener el ancho de la ventana
  
  const [leftPosition, setLeftPosition] = useState(new Animated.Value(leftP));

  useEffect(() => {
    left ? moveLR() : moveRL();
  }, []);

  const moveLR = () => {
    Animated.timing(leftPosition, {
      toValue: windowWidth / 2, // Mover a la mitad del ancho de la pantalla
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  const moveRL = () => {
    Animated.timing(leftPosition, {
      toValue: 0,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        tw`flex `, // Estilo base (ajusta según tu necesidad)
        {
        
          transform: [{ translateX: leftPosition }],
          zIndex: 18,
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

export default Animate;