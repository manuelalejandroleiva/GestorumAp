import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

const Circlegray = () => {
    return (
        <Svg width="18" height="18" viewBox="0 0 18 18" fill="none" >
            <G opacity="0.75">
                <Circle cx="9" cy="9" r="8.25" stroke="#524B6B" stroke-width="1.5" />
            </G>
        </Svg>

    );
};

export default Circlegray;

const styles = StyleSheet.create({});