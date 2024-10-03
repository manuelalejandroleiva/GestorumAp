import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Rect } from "react-native-svg";

interface Props {
  color?: string
  width?:string,
  height?:string
}

const PossitivePlus = ({ color = "#FFC52D",width="41",height="42" }: Props) => {
  return (
    <Svg width={width} height={height} viewBox="0 0 41 42" fill="none" >
<Rect x="0.162262" width={width} height={height} rx="20.4189" fill={color}/>
<Path d="M23.4981 23.4L19.9977 22.2V17.1823M29.332 21C29.332 15.6981 25.1529 11.4 19.9977 11.4C14.8425 11.4 10.6634 15.6981 10.6634 21C10.6634 26.302 14.8425 30.6 19.9977 30.6C20.5959 30.6 21.181 30.5421 21.7479 30.4315M27.5819 24.6V27.6M27.5819 27.6V30.6M27.5819 27.6H30.4988M27.5819 27.6H24.6649" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</Svg>
  )
}

export default PossitivePlus

const styles = StyleSheet.create({})