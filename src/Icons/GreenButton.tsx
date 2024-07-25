

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Circle, Path, Rect } from "react-native-svg";

interface Props{
    color:string
}

const GreenButton = ({color}:Props) => {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="11.6" fill="white" stroke={color} stroke-width="0.8" />
            <Path d="M9.95837 7.91659L14.0417 11.9999L9.95837 16.0833" stroke={color} stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
        </Svg>

    )
}

export default GreenButton

const styles = StyleSheet.create({})