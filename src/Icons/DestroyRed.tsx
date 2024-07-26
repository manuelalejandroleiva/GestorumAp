import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Rect } from "react-native-svg";


interface Props{
    color:string
}

const DestroyRed = ({color}:Props) => {
  return (
    <Svg width="39" height="37" viewBox="0 0 39 37" fill="none" >
    <Rect width="39" height="37" rx="18.5" fill={color}/>
    <Path d="M10.4 12.4H29.6M17.6 24.4V17.2M22.4 24.4V17.2M24.8 29.2H15.2C13.8745 29.2 12.8 28.1255 12.8 26.8V13.6C12.8 12.9373 13.3373 12.4 14 12.4H26C26.6627 12.4 27.2 12.9373 27.2 13.6V26.8001C27.2 28.1255 26.1255 29.2 24.8 29.2ZM17.6 12.4H22.4C23.0627 12.4 23.6 11.8628 23.6 11.2V10C23.6 9.33731 23.0627 8.80005 22.4 8.80005H17.6C16.9373 8.80005 16.4 9.33731 16.4 10V11.2C16.4 11.8628 16.9373 12.4 17.6 12.4Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </Svg>
  )
}

export default DestroyRed

const styles = StyleSheet.create({})