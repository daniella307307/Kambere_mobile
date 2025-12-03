import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Image, Pressable
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { useRouter } from 'expo-router';

 export default function AudioInput(){
  const router  = useRouter();
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = async () => {
    try {
      // Request permissions
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        Alert.alert('Permission Denied', 'Please allow microphone access to record audio.');
        return;
      }

      // Configure audio recording settings
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      // Start recording
      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(recording);
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording:', err);
      Alert.alert('Error', 'Could not start recording.');
    }
  };

  const stopRecording = async () => {
    try {
      if (recording) {
        await recording.stopAndUnloadAsync();
        const uri = recording.getURI(); // Get the recording file URI
        console.log('Recording saved at:', uri);

        // Reset recording state
        setRecording(null);
        setIsRecording(false);

        // Display success message
        Alert.alert('Recording Finished', `Audio saved at:\n${uri}`);
      }
    } catch (err) {
      console.error('Failed to stop recording:', err);
      Alert.alert('Error', 'Could not stop recording.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <FontAwesome name="chevron-left" size={18} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Chatbot</Text>
      </View>
       {/* Icon and description */}
      <Pressable style={styles.iconSection} onPress={()=>{router.push('/components/RecentChats')}}>
        <Image source={require('@/assets/images/AI.png')} style={styles.bulbIcon}/>
        <Text style={styles.linkText}>Tap icon to view recent chats</Text>
      </Pressable>
      {/* Recording Button */}
      <View style={styles.recordingSection}>
        <TouchableOpacity
          style={[styles.recordingButton, isRecording ? styles.recordingActive : {}]}
          onPressIn={startRecording}
          onPressOut={stopRecording}
        >
          <FontAwesome name="microphone" size={50} color="white" />
        </TouchableOpacity>
        <Text style={styles.recordingText}>
          {isRecording ? 'Release to Stop' : 'Press and Hold to Record'}
        </Text>
      </View>

      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/components/Dashboard')}}>
          <FontAwesome name="home" size={24} color="gray" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/tasks')}}>
          <FontAwesome name="file-o" size={24} color="gray" />
          <Text style={styles.navText}>Tasks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/chat')}}>
          <FontAwesome name="android" size={24} color="orange" />
          <Text style={[styles.navText, { color: 'orange' }]}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/game')}}>
          <FontAwesome name="gamepad" size={24} color="gray" />
          <Text style={styles.navText}>Games</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/map')}}>
          <FontAwesome name="map" size={24} color="gray" />
          <Text style={styles.navText}>Map</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    marginTop: 20,
    marginBottom: 10,
  },
  headerText: {
    fontSize: 18,
    marginLeft: 8,
    fontFamily:"Agbalumo",
  },
  iconSection: {
    alignItems: 'center',
  
  },
  bulbIcon: {
    marginVertical: 18,
    width:40,
    height:40,
    backgroundImage:'cover'
  },
  linkText: {
    color: 'blue',
    textDecorationLine: 'underline',
    fontSize: 12,
    fontFamily:"Nunito",
  },
  recordingSection: {
    flex: 1,
    alignItems: 'center',
    marginTop:70
  },
  recordingButton: {
    width: 150,
    height: 150,
    backgroundColor: '#2A4D14', // Dark green
    borderRadius: 400,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  recordingActive: {
    backgroundColor: '#FF0000', // Red while recording
  },
  recordingText: {
    marginTop: 16,
    fontSize: 16,
    color: 'gray',
    fontFamily:"Nunito",
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F8FFF0',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 12,
    color: 'gray',
    marginTop: 4,
  },
});
