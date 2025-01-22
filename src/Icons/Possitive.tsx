import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Rect } from "react-native-svg";

interface Props{
    color?:string
}

const Possitive = ({color="#FFC52D"}:Props) => {
  return (
    <Svg width="41" height="42" viewBox="0 0 41 42" fill="none" >
    <Rect x="0.171021" width="40.8377" height="42" rx="20.4189" fill={color}/>
    <Path d="M23.5069 23.4L20.0065 22.2V17.1823M29.3409 21C29.3409 15.6981 25.1617 11.4 20.0065 11.4C14.8513 11.4 10.6722 15.6981 10.6722 21C10.6722 26.302 14.8513 30.6 20.0065 30.6C20.6047 30.6 21.1898 30.5421 21.7567 30.4315M24.0903 27.6L25.8405 29.4L30.5077 24.6" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </Svg>

  )
}

export default Possitive

const styles = StyleSheet.create({})