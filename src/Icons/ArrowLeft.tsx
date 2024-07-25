import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";

interface Props{
    color:string
}

const ArrowLeft = ({color}:Props) => {
    return (
        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" >
            <Path d="M13.3334 16.6667L7.37385 10.7072C6.98333 10.3167 6.98333 9.6835 7.37385 9.29298L13.3334 3.33341" stroke={color} stroke-width="2" stroke-linecap="round" />
        </Svg>
    )
}

export default ArrowLeft

const styles = StyleSheet.create({})