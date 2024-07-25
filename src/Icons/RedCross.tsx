import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";


interface Props{
    color:string
}

const RedCross = ({color}:Props) => {
  return (
    <Svg width="12" height="12" viewBox="0 0 12 12" fill="none" >
    <Path d="M9.5 9.5L2.5 2.5" stroke={color} stroke-width="2.2" stroke-linecap="round"/>
    <Path d="M9.5 2.5L2.5 9.5" stroke={color} stroke-width="2.2" stroke-linecap="round"/>
    </Svg>
  )
}

export default RedCross

const styles = StyleSheet.create({})