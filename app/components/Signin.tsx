import React, { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Signin = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [familyCode, setFamilyCode] = useState('');
  const router = useRouter();

  // Prepare data for login
  const data = {
    password: password,
    email_or_username: identifier,
  };

  // Function to handle login submission

   const handleSubmit = async () => {
    try {
      const response = await fetch('http://192.168.0.3:8000/kambere/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();

      if (response.status === 200) {
        // Extract the token from response data
        const { token } = responseData;

        // Store the token in AsyncStorage
        await AsyncStorage.setItem('userToken', responseData.access_token);

        Alert.alert('Success', 'You have signed in successfully!');
        router.push('/components/Dashboard');
      } else {
        throw new Error(responseData.message || 'Login failed. Please try again.');
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      Alert.alert('Error', message);
    }
  };

  // Check for existing session when the component loads
  const checkSession = async () => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      // If token exists, navigate to the Dashboard
      router.replace('/components/Dashboard');
    }
  };

  // Run checkSession when the component mounts
  useEffect(() => {
    checkSession();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>
          To <Text style={styles.brand}>Kambere</Text>
        </Text>
        <Text style={styles.tagline}>Play, learn and bond</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.heading}>Login</Text>
        <Text style={styles.description}>Login to access your account</Text>

        {/* Username Input */}
        <View style={styles.inputContainer}>
          <FontAwesome name="envelope" size={20} color="#CCC" />
          <TextInput
            style={styles.textInput}
            placeholder="Username"
            placeholderTextColor="#999"
            onChangeText={setIdentifier}
            value={identifier}
          />
        </View>

        {/* Family Code Input */}
        <View style={styles.inputContainer}>
          <FontAwesome name="sort-numeric-asc" size={20} color="#CCC" />
          <TextInput
            style={styles.textInput}
            placeholder="Family Code"
            placeholderTextColor="#999"
            secureTextEntry
            value={familyCode}
            onChangeText={setFamilyCode}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <FontAwesome name="lock" size={20} color="#CCC" />
          <TextInput
            style={styles.textInput}
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Login Button */}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <TouchableOpacity onPress={() => router.push('/components/Signup')}>
          <Text style={styles.loginText}>
            Don't have an account? <Text style={styles.loginLink}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FFE3',
    paddingHorizontal: 10,
  },
  header: {
    marginTop: 70,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily:"Agbalumo",
    color: '#000',
  },
  subtitle: {
    fontSize: 24,
    color: '#000',
    fontFamily:"Agbalumo",
  },
  brand: {
    color: '#FF6F3F',
    fontSize: 24,
  },
  tagline: {
    fontSize: 14,
    color: '#ccc',
    fontFamily:'Nunito',

  },
  form: {
    marginTop: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#888',
    marginBottom: 30,
    fontFamily:'Nunito',

  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 20,
    paddingHorizontal: 10,
    marginBottom: 15,
    height: 50,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    marginLeft: 10,
    fontFamily:'Nunito',

  },
  button: {
    backgroundColor: '#DE541E',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily:'Nunito',

  },
  loginText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#888',
    fontFamily:'Nunito',

  },
  loginLink: {
    color: '#FF6F3F',
    fontFamily:'Nunito',

  },
});

export default Signin;
