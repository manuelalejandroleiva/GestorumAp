import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";

interface Props{
    color:string
}

const RrowFront = ({color}:Props) => {
  return (
    <Svg width="9" height="16" viewBox="0 0 9 16" fill="none" >
    <Path d="M1.66665 1.33325L7.62621 7.29281C8.01673 7.68334 8.01673 8.3165 7.62621 8.70702L1.66665 14.6666" stroke={color} stroke-width="2" stroke-linecap="round"/>
    </Svg>
  )
}

export default RrowFront

const styles = StyleSheet.create({})