import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";

interface Props{
  color?:string
}

export const ArrowBack = ({color="#fff"}:Props) => {
  return (
    <Svg
      
      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
    >
      <Path
        fill={color}
        d="M21.414 10.707H6.828l5.293-5.293L10.707 4 3 11.707l7.707 7.707L12.121 18l-5.293-5.293h14.586v-2z"
      />
      </Svg>
  
  )
}



const styles = StyleSheet.create({})