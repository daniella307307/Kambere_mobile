import { View, Text , StyleSheet,ImageBackground,Pressable,Image} from 'react-native'
import React from 'react';
import { useRouter } from 'expo-router';

function OpeningPage() {
  const router= useRouter();
  return (
  
      <ImageBackground
    source={require("@/assets/images/family.png")}
    style= {styles.backgroundImage}
    resizeMode='cover'
    
    >
    <View style={styles.overlay}>
    <Image
       style={styles.logo}
      source={require('@/assets/images/logo.png')}/>
      <Text style={styles.title}>Play, Learn and Bond</Text>

    </View>
    <View style={styles.buttonView}>
      <Pressable style={styles.registerButton} onPress={()=>router.push('/components/Signup')}>
        <Text style={{color:'#fff', textAlign:'center', fontFamily:"Nunito"}}>Sign Up</Text>
      </Pressable>
      <Pressable style={styles.loginButton} onPress={()=>router.push('/components/Signin')}>
        <Text style={{color:'#fff', textAlign:'center',fontFamily:"Nunito"}}>Sign In</Text>
      </Pressable>
    </View>

    </ImageBackground>
  );
  
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    

  },
  logo:{
    width:70,
    height:70,

  },
  overlay: {
    position :'absolute',
    top:0,
    bottom:0,
    left:0, 
    right:0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent:'center',
    alignItems:'center'
  },
  title: {
    fontSize: 18,
    color: '#fff', 
    textAlign: 'center',
    fontFamily:'Nunito',

  },
  buttonView:{
    position:'absolute',
    bottom: 20,
    display:'flex',
    flexDirection:'row',
    alignItems:'center', justifyContent: 'space-between',
    marginBottom:10
  },
  registerButton:{
    backgroundColor:'#2A4D14',
    padding:5,
    justifyContent:'center',
    borderRadius:15,
    height:41,
    fontFamily:'Nunito',
    width:140, marginRight: 60,
  },
  loginButton: {
    backgroundColor:'#DE541E',
    padding:5,
    justifyContent:'center',
    borderRadius:15,
    height:41,
    width:140,
    fontFamily:'Nunito',

  }
});

export default OpeningPage;