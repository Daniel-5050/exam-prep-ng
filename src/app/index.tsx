import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/login' as any);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Ionicons
          name="school"
          size={60}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.logo}>
        ExamPrep NG
      </Text>

      <Text style={styles.tagline}>
        National Exam Preparation Platform
      </Text>

      <ActivityIndicator
        size="large"
        color="#3ECF8E"
        style={styles.spinner}
      />

      <Text style={styles.loading}>
        Preparing your learning experience...
      </Text>

      <Text style={styles.version}>
        Version 1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },

  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,

    elevation: 8,
    shadowColor: '#2563EB',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  logo: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E3A8A',
    marginBottom: 10,
  },

  tagline: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },

  spinner: {
    marginBottom: 15,
  },

  loading: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    fontWeight: '500',
  },

  version: {
    position: 'absolute',
    bottom: 40,
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
});