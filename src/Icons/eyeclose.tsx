import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";
interface Props{
    color:string
}
export const Eyeclose = ({color}:Props) => {

   
  return (
    <Svg width="24" height="25" viewBox="0 0 24 25" fill="none" >
<Path d="M20.4 20L5.40002 5M10.2 10.9416C9.82661 11.3533 9.60002 11.894 9.60002 12.4863C9.60002 13.7761 10.6745 14.8217 12 14.8217C12.6112 14.8217 13.169 14.5994 13.5927 14.2334M20.4388 14.8217C21.265 13.5848 21.6 12.5761 21.6 12.5761C21.6 12.5761 19.4154 5.6 12 5.6C11.5837 5.6 11.1839 5.62199 10.8 5.66349M17.4 17.8494C16.0226 18.7281 14.2494 19.3495 12 19.3127C4.67695 19.193 2.40002 12.5761 2.40002 12.5761C2.40002 12.5761 3.45788 9.19808 6.60002 7.14332" stroke={color} stroke-width="2" stroke-linecap="round"/>
</Svg>
  )
}



const styles = StyleSheet.create({})