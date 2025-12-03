import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; 
import { useRouter } from 'expo-router';
import StepIndicator from './StepIndicator';
import { useSignup } from '../SignUpProvider';

const PersonalizeAccount = () => {
    const [phone, setPhone] = useState('');
    const [role, setRole] = useState('');
    const [region, setRegion] = useState('');
    const [likes, setLikes] = useState('');
    const [dislikes, setDislikes] = useState('');
    const totalSteps = 4; 
    const router= useRouter();
    const { updateSignupData } = useSignup();
    const handleNext=()=>{
      updateSignupData({phone_number:phone,family_role:role,region,likes, dislikes});
      router.push('/components/AddMembers')
      console.log()
    }
    return (
      <ScrollView style={styles.container}>
        {/* Header with Step Indicator */}
        <View style={styles.header}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logo}
          />
  
          
           <StepIndicator currentStep={2} totalSteps={totalSteps} /> 
  
          <Text style={styles.stepDescription}>Play, learn and bond</Text>
        </View>
  
        {/* Personalize Section */}
        <View style={styles.form}>
          <Text style={styles.heading}>Personalize Your Account</Text>
          <Text style={styles.subHeading}>
            Customize your account to suit you
          </Text>
  
          {/* Form Fields */}
          <View style={styles.inputContainer}>
            <Icon name="phone" size={20} color="#888" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
  
          <View style={styles.inputContainer}>
            <Icon name="smile-o" size={20} color="#888" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Family Role"
              value={role}
              onChangeText={setRole}
            />
          </View>
  
          <View style={styles.inputContainer}>
            <Image
              source={{ uri: 'https://flagcdn.com/w320/rw.png' }}
              style={styles.iconImage}
            />
            <TextInput
              style={styles.input}
              placeholder="Region"
              value={region}
              onChangeText={setRegion}
            />
          </View>
  
          <View style={styles.inputContainer}>
            <Icon name="thumbs-o-up" size={20} color="#888" style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Likes"
              value={likes}
              onChangeText={setLikes}
            />
          </View>
  
          <View style={styles.inputContainer}>
            <Icon
              name="thumbs-o-down"
              size={20}
              color="#888"
              style={styles.icon}
            />
            <TextInput
              style={styles.input}
              placeholder="Dislikes"
              value={dislikes}
              onChangeText={setDislikes}
            />
          </View>
  
          {/* Continue Button */}
          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>Continue →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };
  
    
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FFE3',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop:30,
  },
  logo: {
    width: 212,
    height: 100,
    resizeMode: 'contain',
  },
  stepIndicator: {
    fontSize: 36,
    color: '#4CAF50',
   
  },
  stepDescription: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  form: {
    flex: 1,
  },
  heading: {
    fontSize: 24,
    fontFamily:'Agbalumo',
    color: '#000',
    marginBottom: 5,
  },
  subHeading: {
    fontSize: 16,
    color: '#888',
    marginBottom: 20,
    fontFamily:'Nunito',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 20,
    marginBottom: 15,
    paddingHorizontal: 10,
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  iconImage: {
    width: 20,
    height: 20,
    marginRight: 10,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#000',
    fontFamily:'Nunito',

  },
  button: {
    backgroundColor: '#DE541E',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    marginTop: 5,
    marginBottom:50
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily:'Nunito',
    
  },
});

export default PersonalizeAccount;
