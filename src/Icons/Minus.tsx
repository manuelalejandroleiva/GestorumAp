import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";

interface Props {
    color: string
}
const Minus = ({ color }: Props) => {
    return (
        <Svg width="18" height="18" viewBox="0 0 18 18" fill="none" >
            <Path d="M16.5 9C16.5 4.85786 13.1421 1.5 9 1.5C4.85786 1.5 1.5 4.85786 1.5 9C1.5 13.1421 4.85786 16.5 9 16.5C13.1421 16.5 16.5 13.1421 16.5 9Z" fill={color} stroke="white" stroke-width="1.5" />
            <Path d="M11.625 9L6.375 9" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </Svg>
    )
}

export default Minus

const styles = StyleSheet.create({})