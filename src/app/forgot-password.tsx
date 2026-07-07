import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ForgotPasswordScreen() {
  return (
  <View style={styles.container}>
    <View style={styles.logoContainer}>
      <Ionicons
        name="lock-open-outline"
        size={45}
        color="#FFFFFF"
      />
    </View>

    <Text style={styles.title}>
      Forgot Password
    </Text>

    <Text style={styles.subtitle}>
      Enter your email address and we'll
      send you instructions to reset your password.
    </Text>

    <View style={styles.inputContainer}>
      <Ionicons
        name="mail-outline"
        size={20}
        color="#2563EB"
      />

      <TextInput
        placeholder="Email Address"
        placeholderTextColor="#9CA3AF"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />
    </View>

    <TouchableOpacity style={styles.button}>
      <Text style={styles.buttonText}>
        SEND RESET LINK
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      onPress={() => router.push('/login' as any)}
    >
      <Text style={styles.backLink}>
        Back to Login
      </Text>
    </TouchableOpacity>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    backgroundColor: '#F8FAFF',
  },

  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,

    elevation: 8,
    shadowColor: '#2563EB',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1E3A8A',
  },

  subtitle: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 10,
    marginBottom: 30,
    lineHeight: 22,
    fontSize: 15,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    paddingHorizontal: 15,
    height: 58,
    marginBottom: 20,
    elevation: 2,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: '#111827',
    fontSize: 15,
  },

  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 16,
    elevation: 4,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },

  backLink: {
    textAlign: 'center',
    marginTop: 20,
    color: '#2563EB',
    fontWeight: '700',
    fontSize: 14,
  },

  footer: {
    textAlign: 'center',
    marginTop: 40,
    color: '#94A3B8',
    fontSize: 12,
  },
});