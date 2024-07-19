import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";
interface Props{
    color:string
}

export const EmailIcon = ({color}:Props) => {
  return (
    <Svg width="22" height="17" viewBox="0 0 22 17" fill="none" >
    <Path d="M3.20002 3.10005L10.317 8.02717C10.7279 8.31166 11.2721 8.31166 11.6831 8.02717L18.8 3.10005M3.80002 15.7H18.2C19.5255 15.7 20.6 14.6255 20.6 13.3V3.70005C20.6 2.37457 19.5255 1.30005 18.2 1.30005H3.80002C2.47454 1.30005 1.40002 2.37457 1.40002 3.70005V13.3C1.40002 14.6255 2.47454 15.7 3.80002 15.7Z" stroke={color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </Svg>
  
  )
}



const styles = StyleSheet.create({})