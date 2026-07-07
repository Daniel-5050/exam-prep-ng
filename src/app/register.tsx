import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  ref,
  set,
} from 'firebase/database';


import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { KeyboardAwareScrollView }
from 'react-native-keyboard-aware-scroll-view';
import { database } from '../firebase/config';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import RotatingLoader from '../components/RotatingLoader';

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] =
    useState('');

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

    const [loading, setLoading] = useState(false);


    

  
const handleRegister = async () => {
  if (
    !fullName.trim() ||
    !email.trim() ||
    !password.trim() ||
    !confirmPassword.trim()
  ) {
    Alert.alert(
      'Error',
      'Please fill all fields'
    );
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert(
      'Error',
      'Passwords do not match'
    );
    return;
  }

  setLoading(true);

  try {
    // Create Firebase Auth User
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      );

    const user = userCredential.user;

    // Save User Profile
    await set(
      ref(database, `users/${user.uid}`),
      {
        uid: user.uid,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),

        createdAt:
          new Date().toISOString(),

        scores: {
          mathematics: 0,
          english: 0,
          physics: 0,
          chemistry: 0,
          biology: 0,
          agriculturalScience: 0,
          civicEducation: 0,
        },

        weakAreas: [],

        profile: {
          level: 'Beginner',
          totalPoints: 0,
          testsTaken: 0,
        },
      }
    );

    Alert.alert(
      'Success',
      'Account Created Successfully'
    );

    router.replace('/login');
  } catch (error: any) {
    Alert.alert(
      'Registration Failed',
      error.message
    );
  } finally {
    setLoading(false);
  }
};




return (
  <View style={{ flex: 1 }}>
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      enableOnAndroid={true}
      extraScrollHeight={20}
      keyboardShouldPersistTaps="handled"
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Ionicons
          name="school"
          size={45}
          color="#FFFFFF"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>
        Create Account
      </Text>

      <Text style={styles.subtitle}>
        Create your account and start preparing
        for your exams today.
      </Text>

      {/* Full Name */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="person-outline"
          size={20}
          color="#2563EB"
        />

        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
        />
      </View>

      {/* Email */}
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
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color="#2563EB"
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!showPassword}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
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
            color="#64748B"
          />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
      <View style={styles.inputContainer}>
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color="#2563EB"
        />

        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!showConfirmPassword}
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          onPress={() =>
            setShowConfirmPassword(
              !showConfirmPassword
            )
          }
        >
          <Ionicons
            name={
              showConfirmPassword
                ? 'eye-off-outline'
                : 'eye-outline'
            }
            size={22}
            color="#64748B"
          />
        </TouchableOpacity>
      </View>

      {/* Register Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading
            ? 'CREATING ACCOUNT...'
            : 'CREATE ACCOUNT'}
        </Text>
      </TouchableOpacity>

      {/* Login Link */}
      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>
          Already have an account?
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/login')}
        >
          <Text style={styles.loginLink}>
            Sign In
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        © 2026 ExamPrep NG
      </Text>
    </KeyboardAwareScrollView>

    {/* Floating Loader */}
    {loading && (
      <View style={styles.loaderFloating}>
        <RotatingLoader />

        <Text style={styles.loaderText}>
          Creating Account...
        </Text>
      </View>
    )}
  </View>
);


}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 40,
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
    marginBottom: 15,
    height: 58,

    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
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
    marginTop: 10,

    elevation: 4,
    shadowColor: '#2563EB',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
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

  loginLink: {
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



  // --------------CSS for preloader ----------------


  loaderFloating: {
  position: 'absolute',

  left: '50%',
  top: '50%',

  width: 200,
  height: 200,

  marginLeft: -100,
  marginTop: -100,

  backgroundColor: '#FFFFFF',
  borderRadius: 30,

  justifyContent: 'center',
  alignItems: 'center',

  elevation: 15,

  shadowColor: '#2563EB',
  shadowOffset: {
    width: 0,
    height: 6,
  },
  shadowOpacity: 0.2,
  shadowRadius: 10,

  zIndex: 999,
},

loaderText: {
  marginTop: 20,
  fontSize: 16,
  fontWeight: '700',
  color: '#2563EB',
  letterSpacing: 0.5,
  textAlign: 'center',
},
});