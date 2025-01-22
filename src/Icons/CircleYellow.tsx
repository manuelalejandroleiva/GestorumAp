import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

const CircleYellow = () => {
    return (
        <Svg width="18" height="18" viewBox="0 0 18 18" fill="none" >
            <Circle cx="9" cy="9" r="8.25" stroke="#FFC52D" stroke-width="1.5" />
            <Circle cx="9" cy="9" r="6" fill="#FFC52D" />
        </Svg>
    );
};

export default CircleYellow;

const styles = StyleSheet.create({});