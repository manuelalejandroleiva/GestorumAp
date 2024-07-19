


import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Rect } from "react-native-svg";

interface Props {
    color: string;
    background?:string
}

export const ArrowFront = ({ color,background='white' }: Props) => {
    
    return (
        <Svg width="27" height="27" viewBox="0 0 27 27" fill="none">
            <Rect width="27" height="27" rx="8" fill={background} fill-opacity="0.7" />
            <Path d="M10 8L14.8996 13.7173C14.9639 13.7923 15 13.894 15 14C15 14.106 14.9639 14.2077 14.8996 14.2827L10 20" stroke={color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </Svg>

    )
}



const styles = StyleSheet.create({})