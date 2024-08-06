import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Rect, Defs, ClipPath } from "react-native-svg";

const BtnGetStarted = () => {
    return (


        <Svg width="47" height="47" viewBox="0 0 47 47" fill="none" >
            <Rect x="0.354492" width="46.6458" height="46.6458" rx="23.3229" fill="#FFC52D" />
            <G clip-path="url(#clip0_675_7025)">
                <Path d="M32.6654 24.1473L28.5337 28.2791C28.306 28.5068 28.0075 28.6206 27.7091 28.6206C27.4106 28.6206 27.1122 28.5068 26.8845 28.2791C26.4291 27.8236 26.4291 27.0853 26.8845 26.6299L29.0255 24.4889H15.5148C14.8707 24.4889 14.3486 23.9668 14.3486 23.3228C14.3486 22.6787 14.8707 22.1566 15.5148 22.1566H29.0255L26.8845 20.0156C26.4291 19.5602 26.4291 18.8219 26.8845 18.3665C27.3399 17.911 28.0782 17.911 28.5337 18.3665L32.6654 22.4982C33.1208 22.9536 33.1208 23.692 32.6654 24.1473Z" fill="white" />
            </G>
            <Defs>
                <ClipPath id="clip0_675_7025">
                    <Rect width="18.6583" height="18.6583" fill="white" transform="translate(14.3486 13.9937)" />
                </ClipPath>
            </Defs>
        </Svg>



    )
}

export default BtnGetStarted

const styles = StyleSheet.create({})