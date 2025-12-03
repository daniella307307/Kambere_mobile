import { View, Text, StyleSheet, ImageBackground, Pressable, Image } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <Pressable
      style={styles.container}
      onPress={() => {
        router.push('/components/OpeningPage');
      }}
    >
      <ImageBackground
        source={require('@/assets/images/family.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <Image style={styles.logo} source={require('@/assets/images/logo.png')} />
          <Text style={styles.title}>Play, Learn, and Bond</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 70,
    height: 70,
    marginBottom: 10, // Add spacing between logo and title
  },
  title: {
    fontSize: 24,
    fontFamily:'Nunito',
    color: '#fff',
    textAlign: 'center',
  },
});
