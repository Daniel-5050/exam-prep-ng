import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Alert } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import RotatingLoader from '../components/RotatingLoader';


export default function LoginScreen() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] =
  useState('');

  const [loading, setLoading] =
  useState(false);



  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        'Error',
        'Please enter your email and password'
      );
      return;
    }

    setLoading(true);

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      );

      Alert.alert(
        'Success',
        'Login Successful'
      );

      router.replace('/dashboard');
    } catch (error: any) {
      Alert.alert(
        'Login Failed',
        'Invalid email or password'
      );
    } finally {
      setLoading(false);
    }
  };




  // ================= LOGIN SCREEN =================



return (
  <View style={{ flex: 1 }}>
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Ionicons
          name="school"
          size={45}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.title}>
        Login
      </Text>

      <Text style={styles.subtitle}>
        Access your account and continue your
        exam preparation journey.
      </Text>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="mail-outline"
          size={20}
          color="#9CA3AF"
        />

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color="#9CA3AF"
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!showPassword}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          autoCapitalize="none"
        />

        <TouchableOpacity
          onPress={() =>
            setShowPassword(!showPassword)
          }
        >
          <Ionicons
            name={
              showPassword
                ? 'eye-off-outline'
                : 'eye-outline'
            }
            size={22}
            color="#9CA3AF"
          />
        </TouchableOpacity>
      </View>

      {/* Forgot Password */}
      <TouchableOpacity
        onPress={() =>
          router.push('/forgot-password' as any)
        }
      >
        <Text style={styles.forgotPassword}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'PLEASE WAIT...' : 'LOGIN'}
        </Text>
      </TouchableOpacity>

      {/* Register */}
      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>
          Don't have an account?
        </Text>

        <TouchableOpacity
          onPress={() =>
            router.push('/register' as any)
          }
        >
          <Text style={styles.signUp}>
            Sign Up Here
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        © ExamPrep NG
      </Text>
    </ScrollView>

    {/* Floating Loader */}
    {loading && (
      <View style={styles.loaderFloating}>
        <RotatingLoader />

        <Text style={styles.loaderText}>
          Logging In...
        </Text>
      </View>
    )}
  </View>
);


}


const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F8FAFF',
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 40,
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
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 58,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    elevation: 2,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: '#111827',
    fontSize: 15,
  },

  forgotPassword: {
    textAlign: 'right',
    color: '#2563EB',
    marginBottom: 25,
    fontWeight: '600',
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

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  bottomText: {
    color: '#64748B',
    fontSize: 14,
  },

  signUp: {
    color: '#2563EB',
    fontWeight: '700',
    marginLeft: 5,
  },

  footer: {
    textAlign: 'center',
    marginTop: 40,
    color: '#94A3B8',
    fontSize: 12,
  },


// ============ PRELOADER CSS ============

// ================= LOADER STYLES =================

loaderFloating: {
  position: 'absolute',
  alignSelf: 'center',
  top: '45%',

  width: 180,
  height: 180,

  backgroundColor: '#FFFFFF',
  borderRadius: 24,

  justifyContent: 'center',
  alignItems: 'center',

  elevation: 12,

  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 4,
  },
  shadowOpacity: 0.15,
  shadowRadius: 8,

  zIndex: 999,
},

loaderText: {
  marginTop: 18,
  fontSize: 16,
  fontWeight: '700',
  color: '#2563EB',
  textAlign: 'center',
},

});