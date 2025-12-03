import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';

const SuccessFullGame = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBack}>
          <FontAwesome name="chevron-left" size={18} color="black" />
          <Text style={styles.headerTitle}>Games</Text>
        </TouchableOpacity>
      </View>

      {/* Confirmation Section */}
      <View style={styles.content}>
        <Text style={styles.thankYouText}>Thank you for sharing your thoughts!</Text>
        <Text style={styles.responseText}>Your responses have been recorded.</Text>

        <View style={styles.iconWrapper}>
          <View style={styles.successIcon}>
            <Icon name="check" size={40} color="white" />
          </View>
          <Image
            source={require('@/assets/images/sparkles.png')} // Replace with your sparkle icon path
            style={styles.sparkles}
          />
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.button} onPress={()=>{router.push('/(tabs)/game')}}>
        <Text style={styles.buttonText}>See What Your Family Thinks!</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
 
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  headerBack: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    marginLeft: 10,
    fontFamily:"Agbalumo",
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 16,
    width:'100%',
    justifyContent:'center',
    marginTop:40
  },
  thankYouText: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  responseText: {
    fontSize: 18,
    color: '#555',
    textAlign: 'center',
    marginBottom: 24,
    fontFamily:"Nunito",
  },
  iconWrapper: {
    position: 'relative',
    marginBottom: 32,
  },
  successIcon: {
    backgroundColor: '#2E6D38',
    borderRadius: 50,
    padding: 20,
  },
  sparkles: {
    position: 'absolute',
    top: -10,
    right: -10,
    width: 40,
    height: 40,
  },
  button: {
    backgroundColor: '#D94E1F',
    borderRadius: 8,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignSelf: 'center',
    marginBottom: 32,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    textAlign:'center',
    fontFamily:"Nunito",
  },
});

export default SuccessFullGame;
