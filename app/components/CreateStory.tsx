import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Image,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CreateStory = () => {
  const [content, setContent] = useState('');
  const [stories, setStories] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);

  useEffect(() => {
    // Fetch the stories from the database
    const fetchStories = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        };
        const response = await axios.get('http://192.168.56.1:8000/kambere/family-stories/', config);
        setStories(response.data); // Store the fetched stories in state
      } catch (error) {
        Alert.alert('Error', 'Failed to load stories. Please try again later.');
      }
    };

    fetchStories();
  }, []);

  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      };

      const data = { title: "The last Story", content, created_by: 'Daniella' };
      if (token) {
        const response = await axios.post('http://192.168.56.1:8000/kambere/family-stories/', data, config);
        if (response.status === 200 || response.status === 201) {
          Alert.alert('Success', 'Story successfully created');
          setContent(''); // Clear input field after successful submission
        }
      } else {
        Alert.alert("Token is invalid");
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to create story. Please try again later.');
    }
  };

  const openModal = (story) => {
    setSelectedStory(story); // Set selected story for display
    setModalVisible(true); // Show the modal
  };

  const closeModal = () => {
    setModalVisible(false); // Hide the modal
    setSelectedStory(null); // Clear selected story
  };

  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <FontAwesome name="chevron-left" size={18} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Story Time</Text>
      </View>

      {/* Icon and description */}
      <View style={{ paddingHorizontal: 20 }}>
        <Text style={{ fontFamily: "Nunito", fontSize: 20, marginVertical: 20 }}>
          <Text style={{ color: '#DE541E' }}>Storytelling </Text>Game
        </Text>
        <Text style={{ fontWeight: "bold" }}>Choose a story to play</Text>
      </View>

      <TouchableOpacity>
        <Text
          style={{
            color: "#0601B4",
            fontFamily: "Nunito",
            textDecorationLine: "underline",
            textAlign: 'right'
          }}>
          Create your own story
        </Text>
      </TouchableOpacity>

      {/* Questions Grid */}
      <FlatList
        data={stories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ width: '100%' }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: '#F8FFE5' }]}
            onPress={() => openModal(item)} // Open modal with the selected story
          >
            <Image source={require("@/assets/images/speaker_b.png")} />
            <View>
              <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
              <Text style={styles.cardText}>{item.content}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Input and Send Button */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Create a story ..."
          placeholderTextColor="#888"
          value={content}
          onChangeText={setContent}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSubmit}>
          <FontAwesome name='send' size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/') }}>
          <FontAwesome name="home" size={24} color="gray" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/tasks') }}>
          <FontAwesome name="file-o" size={24} color="gray" />
          <Text style={styles.navText}>Tasks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/chat') }}>
          <FontAwesome name="android" size={24} color="orange" />
          <Text style={[styles.navText, { color: 'orange' }]}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/game') }}>
          <FontAwesome name="gamepad" size={24} color="gray" />
          <Text style={styles.navText}>Games</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/map') }}>
          <FontAwesome name="map" size={24} color="gray" />
          <Text style={styles.navText}>Map</Text>
        </TouchableOpacity>
      </View>

      {/* Modal for viewing full story */}
      {selectedStory && (
        <Modal
          visible={isModalVisible}
          animationType="slide"
          onRequestClose={closeModal}
        >
          <View style={styles.modalContainer}>
            <ScrollView contentContainerStyle={styles.modalContent}>
              <Text style={styles.modalTitle}>{selectedStory.title}</Text>
              <Text style={styles.modalContentText}>{selectedStory.content}</Text>
              <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </Modal>
      )}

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
  },
  headerText: {
    fontSize: 18,
    marginLeft: 8,
    fontFamily: "Agbalumo",
  },
  card: {
    flex: 1,
    marginHorizontal: 8,
    padding: 16,
    borderRadius: 20,
    paddingVertical: 20,
    marginVertical: 20,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  cardText: {
    fontSize: 12,
    color: 'black',
    fontFamily: "Nunito",
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginVertical: 14,
  },
  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 20,
    paddingHorizontal: 16,
    backgroundColor: '#D9D9D9',
    fontSize: 16,
    color: '#000',
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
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
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    width: '100%',
    height: '100%',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    height: '100%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalContentText: {
    fontSize: 16,
    marginBottom: 20,
    fontFamily:'Nunito'
  },
  closeButton: {
    backgroundColor: '#DE541E',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    fontFamily:"Nunito"
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontFamily:"Nunito"
  },
});

export default CreateStory;
