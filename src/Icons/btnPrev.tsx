import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Rect, Defs, ClipPath } from "react-native-svg";

const BtnPrev = () => {
    return (
        <Svg width="47" height="47" viewBox="0 0 47 47" fill="none" >
            <Rect x="-0.5" y="0.5" width="45.6458" height="45.6458" rx="22.8229" transform="matrix(-1 0 0 1 45.6455 0)" stroke="#CBCBCB" />
            <G clip-path="url(#clip0_675_7029)">
                <Path d="M14.3346 24.1473L18.4663 28.2791C18.694 28.5068 18.9925 28.6206 19.2909 28.6206C19.5894 28.6206 19.8878 28.5068 20.1155 28.2791C20.5709 27.8236 20.5709 27.0853 20.1155 26.6299L17.9745 24.4889H31.4852C32.1293 24.4889 32.6514 23.9668 32.6514 23.3228C32.6514 22.6787 32.1293 22.1566 31.4852 22.1566H17.9745L20.1155 20.0156C20.5709 19.5602 20.5709 18.8219 20.1155 18.3665C19.6601 17.911 18.9218 17.911 18.4663 18.3665L14.3346 22.4982C13.8792 22.9536 13.8792 23.692 14.3346 24.1473Z" fill="#767676" />
            </G>
            <Defs>
                <ClipPath id="clip0_675_7029">
                    <Rect width="18.6583" height="18.6583" fill="white" transform="matrix(-1 0 0 1 32.6514 13.9937)" />
                </ClipPath>
            </Defs>
        </Svg>
    )
}

export default BtnPrev

const styles = StyleSheet.create({})