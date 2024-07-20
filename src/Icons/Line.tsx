


import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Line } from "react-native-svg";
interface Props{
    color:string
}
export const Lines = ({color}:Props) => {

   
  return (
    <Svg width="282" height="2" viewBox="0 0 282 2" fill="none">
    <Line x1="-0.000854492" y1="1" x2="282.001" y2="1" stroke={color}/>
    </Svg>
  )
}



const styles = StyleSheet.create({})