import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Rect } from "react-native-svg";
import { color } from 'react-native-elements/dist/helpers';


interface PropsColor{
    color:string
}
const Ray = ({color}:PropsColor) => {
  return (
    <Svg width="6" height="2" viewBox="0 0 6 2" fill="none" >
<Path d="M5.94 0.0079999V1.424H0.852V0.0079999H5.94Z" fill={color}/>
</Svg>
  )
}

export default Ray

const styles = StyleSheet.create({})