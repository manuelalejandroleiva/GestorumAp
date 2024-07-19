import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart } from 'react-native-svg-charts';

const PieChartWithLabels = ({ data }) => {
  // Example data: [{ title: 'One', value: 10, color: '#E38627' }, ...]
  
  // Extract labels and values from data
  const labels = data.map(item => item.title);
  const values = data.map(item => item.value);
  const colors = data.map(item => item.color);

  // Generate pie chart data
  const pieData = values.map((value, index) => ({
    value,
    svg: {
      fill: colors[index],
      onPress: () => console.log('press', index),
    },
    key: `pie-${index}`,
    arc: { outerRadius: '80%', padAngle: 0.1 },
    padAngle: 0.05,
  }));

  // Generate labels for the chart
  const Labels = ({ slices }) => {
    return slices.map((slice, index) => {
      const { pieCentroid, data } = slice;
      return (
        <Text
          key={index}
          x={pieCentroid[0]}
          y={pieCentroid[1]}
          fill={'white'}
          textAnchor={'middle'}
          alignmentBaseline={'middle'}
          fontSize={14}
          stroke={'black'}
          strokeWidth={0.2}
        >
          {labels[index]}
        </Text>
      );
    });
  };

  return (
    <View style={styles.container}>
      <PieChart style={styles.chart} data={pieData}>
        <Labels />
      </PieChart>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chart: {
    height: 150,
    
  },
});

export default PieChartWithLabels;