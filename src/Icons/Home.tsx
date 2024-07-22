import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";
interface Props {
    color: string
}

export const Home = ({ color }: Props) => {
    return (
        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <Path d="M2.5 16.3334V8.22975C2.5 7.59605 2.80033 6.99984 3.30954 6.62264L8.80955 2.54857C9.51674 2.02472 10.4833 2.02472 11.1905 2.54857L16.6905 6.62264C17.1997 6.99984 17.5 7.59605 17.5 8.22975V16.3334C17.5 17.438 16.6046 18.3334 15.5 18.3334H4.5C3.39543 18.3334 2.5 17.438 2.5 16.3334Z" stroke="#121219" stroke-width="1.5" />
            <Path d="M7.08337 18.3333V12.75C7.08337 11.9216 7.75495 11.25 8.58337 11.25H11.4167C12.2451 11.25 12.9167 11.9216 12.9167 12.75V18.3333" stroke={color} stroke-width="1.5" stroke-linecap="round" />
        </Svg>

    )
}



const styles = StyleSheet.create({})