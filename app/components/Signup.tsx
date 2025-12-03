import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import{ FontAwesome } from '@expo/vector-icons'
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView
} from 'react-native';
import { useSignup } from '../SignUpProvider';



const Signup = () => {
  const router= useRouter()
  const [isChecked, setChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const { updateSignupData } = useSignup();
  const handleNext= ()=>{
    updateSignupData({email, password,username, confirm_password: confirmPassword});
    router.push('/components/Signuplike')
  }
 
  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <View style={styles.header}>
        <Text style={styles.title} >Welcome to</Text>
        <Text style={styles.subtitle}>
           <Text style={styles.brand}>Kambere</Text>
        </Text>
        <Text style={styles.tagline}>Play, learn and bond</Text>
      </View>

      {/* Form Section */}
      <View style={styles.form}>
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.description}>Sign up to get started!</Text>

        {/* Email Input */}
        <View style={styles.inputContainer}>
         <FontAwesome name='envelope' size={30} color="#CCC"/>
          <TextInput
            style={styles.textInput}
            placeholder="Enter Email"
            placeholderTextColor="#999"
            value={email} 
            onChangeText={setEmail}
          />
        </View>
        <View style={styles.inputContainer}>
         <FontAwesome name="user" size={30} color="#CCC"/>
          <TextInput
            style={styles.textInput}
            placeholder="Enter Username"
            placeholderTextColor="#999"
            value={username} 
            onChangeText={setUsername}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <FontAwesome name="lock" size ={30} color="#ccc"/>
          <TextInput
            style={styles.textInput}
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={password} 
            onChangeText={setPassword}
          />
        </View>

        {/* Confirm Password Input */}
        <View style={styles.inputContainer}>
         <FontAwesome name="lock" size ={30} color="#ccc"/>
          <TextInput
            style={styles.textInput}
            placeholder="Confirm Password"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={confirmPassword} 
            onChangeText={setConfirmPassword}
          />
        </View>

        {/* Terms and Policies */}
        <View style={styles.checkboxContainer}>
          <Switch
            value={isChecked}
            onValueChange={setChecked}
            style={styles.checkbox}
          />
          <Text style={styles.checkboxLabel}>I agree to the terms & policies</Text>
        </View>

        {/* Register with other platforms */}
        {/* <View style={styles.socialContainer}>
          <Text style={styles.orText}>Or register with:</Text>
          <View style={styles.socialIcons}>
            <Image
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Google_Logo.png' }}
              style={styles.iconImage}
            />
            <Image
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' }}
              style={styles.iconImage}
            />
          </View>
        </View> */}

        {/* Continue Button */}
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Continue →</Text>
        </TouchableOpacity>

        {/* Login Link */}
       
       <TouchableOpacity onPress={()=>{router.push('/components/Signin')}}>
       <Text style={styles.loginText}>
          Already have an account? <Text style={styles.loginLink}>Login</Text>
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
    paddingHorizontal: 20,
   
  },
  header: {
    marginTop: 50,
    alignItems: 'center',
    fontFamily:'Agbalumo',
  },
  title: {
    fontSize: 24,
    color: '#000',
    fontFamily: 'Agbalumo',
  },
  subtitle: {
    fontSize: 24,
    color: '#000',
  },
  brand: {
    fontSize: 24,
    color: '#FF6F3F',
    fontFamily: 'Agbalumo',
  },
  tagline: {
    fontSize: 14,
    color: '#AAA',
    fontFamily:'Nunito'
  },
  form: {
    marginTop: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#888',
    marginBottom: 30,
    fontFamily:'Nunito'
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
    fontSize: 14,
    color: '#000',
    marginLeft: 10,
    fontFamily:'Nunito'
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    marginRight: 10,
  },
  checkboxLabel: {
    fontSize: 14,
    fontFamily:'Nunito',
    color: '#000',
  },
  socialContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  orText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  socialIcons: {
    flexDirection: 'row',
    gap: 20,
  },
  iconImage: {
    width: 40,
    height: 40,
  },
  button: {
    backgroundColor: '#DE541E',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily:'Nunito'
  },
  loginText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#888',
  },
  loginLink: {
    color: '#FF6F3F',
    fontFamily:'Nunito'
  },
});

export default Signup;