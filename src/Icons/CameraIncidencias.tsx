import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';


interface Color{
    color:string
}

const CameraIncidencias = ({color}:Color) => {
  return (
    <Svg width="18" height="18" viewBox="0 0 18 18" fill="none" >
    <Path d="M6.00018 4.125L6.09665 3.5462C6.25738 2.58183 7.09176 1.875 8.06944 1.875L9.93093 1.875C10.9086 1.875 11.743 2.58183 11.9037 3.5462L12.0002 4.125" stroke={color} stroke-width="1.5" stroke-linecap="round"/>
    <Path d="M6 4.125H3.5C2.39543 4.125 1.5 5.02043 1.5 6.125V14.125C1.5 15.2296 2.39543 16.125 3.5 16.125H14.5C15.6046 16.125 16.5 15.2296 16.5 14.125V6.125C16.5 5.02043 15.6046 4.125 14.5 4.125H12" stroke={color} stroke-width="1.5" stroke-linecap="round"/>
    <Path d="M12.158 10.1877C12.158 8.43876 10.7441 7.021 9.00006 7.021C7.256 7.021 5.84216 8.43876 5.84216 10.1877C5.84216 11.9366 7.256 13.3543 9.00006 13.3543C10.7441 13.3543 12.158 11.9366 12.158 10.1877Z" stroke={color} stroke-width="1.5"/>
    </Svg>
  )
}

export default CameraIncidencias

const styles = StyleSheet.create({})