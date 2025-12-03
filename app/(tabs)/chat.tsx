import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router'
export default function chat() {
  const router= useRouter();
  return (
    <View style={styles.container}> 
      <Image source={require('@/assets/images/AI.png')} style={styles.logo} />
      <Text style={styles.title}>Ask <Text style={{color:'#DE541E'}}>AI</Text></Text>
      <Text style={styles.subtitle}>Use chatbot or audio bot</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.buttonGreen} onPress={()=>{router.push('/components/TextInput')}}>
          <FontAwesome color='white' name='pencil' size={20} />
          <Text style={styles.buttonText}>Use chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={()=>{router.push('/components/AudioInput')}}>
        <FontAwesome color='white' name='microphone' size={20} />
          <Text style={styles.buttonText}>Use audio</Text>
        </TouchableOpacity>
      </View>      
    </View>
  );
};




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    alignItems: 'center',
    justifyContent:'center'
  },
   header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    marginBottom: 5,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    justifyContent:'center',
    alignItems: 'center', 
  },
  title: {
    fontSize: 32,
    fontFamily:"Agbalumo",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    color: '#000',
    fontFamily:"Agbalumo",
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  button: {
    backgroundColor: '#F26A2E',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '40%',
    display:'flex',
    flexDirection:'row',
    justifyContent:'center'
  },
  buttonGreen:{
    backgroundColor: '#2A4D14',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '40%',
    display:'flex',
    flexDirection:'row',
    justifyContent:'center'
  },
  
    buttonText: {
    color: 'white',
    fontSize: 16,
    fontFamily:"Nunito",
    marginLeft: 10,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor:   
 '#F2F2F2',
    padding: 10,
  },
  bottomBarItem: {
    alignItems: 'center',
  },
  bottomBarItemIcon: {
    width: 24,
    height: 24,
    marginBottom: 5,
  },
  bottomBarItemText: {
    fontSize: 12,
  },
});