


import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";

interface Props{
    color:string
}

export const Collapse = ({color}:Props) => {
    return (
        <Svg width="21" height="14" viewBox="0 0 21 14" fill="none" >
            <Path d="M1 1L20 1" stroke={color} stroke-width="2" stroke-linecap="round" />
            <Path d="M1 7L20 7" stroke={color} stroke-width="2" stroke-linecap="round" />
            <Path d="M1 13L20 13" stroke={color} stroke-width="2" stroke-linecap="round" />
        </Svg>

    )
}



const styles = StyleSheet.create({})