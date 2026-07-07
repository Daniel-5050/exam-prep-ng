import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

type TimerProps = {
  duration: number; // in seconds
  onTimeUp: () => void;
};

export default function Timer({
  duration,
  onTimeUp,
}: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <View style={styles.timerContainer}>
      <Text style={styles.timerLabel}>
        Time Remaining
      </Text>

      <Text style={styles.timerText}>
        ⏱️ {formatTime(timeLeft)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  timerContainer: {
    backgroundColor: '#EEF0FF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 120,
  },

  timerLabel: {
    fontSize: 12,
    color: '#777',
    marginBottom: 4,
  },

  timerText: {
    color: '#5B5FEF',
    fontSize: 22,
    fontWeight: '700',
  },
});