import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";
import { color } from 'react-native-elements/dist/helpers';


interface Props {
  color: string
}

export const Rotate = ({ color }: Props) => {
  return (
    <Svg

      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
    >
      <Path
        fill={color}
        d="M0 0 C1.32 0 2.64 0 4 0 C4 2.64 4 5.28 4 8 C1.03 8 -1.94 8 -5 8 C-4.67 6.35 -4.34 4.7 -4 3 C-7.59447787 2.66562997 -9.66663647 2.83686465 -12.9375 4.4375 C-15.21659499 6.74703162 -15.21659499 6.74703162 -15.0859375 9.26953125 C-14.83455824 11.54990025 -14.48380785 13.75819728 -14 16 C-9.32559573 16.96477426 -9.32559573 16.96477426 -4.6875 16.3125 C-2.69003398 14.75891532 -1.93211237 13.33028092 -1 11 C0.32 11.33 1.64 11.66 3 12 C2.16207611 15.14221458 1.53440843 17.44650556 -0.75 19.8125 C-3.65294946 21.34461221 -5.70317689 21.87071282 -9 22 C-13.05117005 20.62672202 -16.27856324 19.34280527 -19 16 C-20.44555749 11.45558274 -20.44052285 7.95152935 -18.4375 3.625 C-12.66070642 -2.59616232 -7.76785402 -2.58928467 0 0 Z"
        transform="translate(20,2)"
      />
    </Svg>

  )
}



const styles = StyleSheet.create({})