import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface DonutChartProps {
  high: number;
  medium: number;
  low: number;
}

export function DonutChart({ high, medium, low }: DonutChartProps) {
  const total = high + medium + low;
  const highPercent = total ? (high / total) * 100 : 0;
  const mediumPercent = total ? (medium / total) * 100 : 0;
  const lowPercent = total ? (low / total) * 100 : 0;

  const circleStyles = {
    background: `conic-gradient(#ef4444 0deg ${highPercent * 3.6}deg, #f59e0b ${
      highPercent * 3.6
    }deg ${(highPercent + mediumPercent) * 3.6}deg, #10b981 ${
      (highPercent + mediumPercent) * 3.6
    }deg 360deg)`
  } as any;

  return (
    <View style={styles.container}>
      <View style={[styles.donut, circleStyles]}>
        <View style={styles.center}>
          <Text style={styles.centerText}>{Math.round(highPercent)}%</Text>
          <Text style={styles.centerSub}>High Priority</Text>
        </View>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#ef4444' }]} />
          <Text style={styles.legendText}>High ({high})</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#f59e0b' }]} />
          <Text style={styles.legendText}>Medium ({medium})</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#10b981' }]} />
          <Text style={styles.legendText}>Low ({low})</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 16,
  },
  donut: {
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  centerText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
  },
  centerSub: {
    fontSize: 12,
    color: '#475569',
    marginTop: 4,
  },
  legend: {
    gap: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 14,
    color: '#475569',
  },
});
