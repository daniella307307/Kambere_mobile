import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Image,
  Modal,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const StoryTelling = () => {
  const stories = [
    {
      id: '1',
      title: 'The Wisdom of Sebantu',
      text: 'This story highlights the importance of resilience, community support, and connection to nature.',
      color: '#F8C36B',
      image: '@/assets/images/speaker_b.png',
    },
    {
      id: '2',
      title: 'Akanyoni katagurutse',
      text: 'This story is often used to teach children the value of nurturing relationships and finding joy in small acts of kindness.',
      color: '#FFD2BA',
    },
    {
      id: '3',
      title: 'Mukobwa and the Magic Calabash',
      text: 'The story teaches generosity, selflessness, and how the spirit of giving brings families closer together.',
      color: '#E1E2F6',
    },
  ];

  const router = useRouter();

  // State for Modal Visibility and Selected Story
  const [selectedStory, setSelectedStory] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openStoryModal = (story) => {
    setSelectedStory(story);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedStory(null);
  };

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
        <Text style={{ fontFamily: 'Nunito', fontSize: 20, marginVertical: 20 }}>
          <Text style={{ color: '#DE541E' }}>Storytelling </Text>Game
        </Text>
        <Text style={{ fontWeight: 'bold' }}>Choose a story to play</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          router.push('/components/CreateStory');
        }}
      >
        <Text
          style={{
            color: '#0601B4',
            fontFamily: 'Nunito',
            textDecorationLine: 'underline',
            textAlign: 'right',
          }}
        >
          Create your own story
        </Text>
      </TouchableOpacity>

      {/* Story Cards */}
      <FlatList
        data={stories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openStoryModal(item)}>
            <View style={[styles.card, { backgroundColor: item.color }]}>
              <Image
                source={require('@/assets/images/speaker_b.png')}
                style={styles.cardImage}
              />
              <View>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardText}>{item.text}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Modal to Show Full Story */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedStory && (
              <>
                <Text style={styles.modalTitle}>{selectedStory.title}</Text>
                <Text style={styles.modalText}>{selectedStory.text}</Text>
                <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}>
          <FontAwesome name="home" size={24} color="gray" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/(tabs)/tasks')}
        >
          <FontAwesome name="file-o" size={24} color="gray" />
          <Text style={styles.navText}>Tasks</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/(tabs)/chat')}
        >
          <FontAwesome name="android" size={24} color="orange" />
          <Text style={[styles.navText, { color: 'orange' }]}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/(tabs)/game')}
        >
          <FontAwesome name="gamepad" size={24} color="gray" />
          <Text style={styles.navText}>Games</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/(tabs)/map')}
        >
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
  },
  headerText: {
    fontSize: 18,
    marginLeft: 8,
    fontFamily: 'Agbalumo',
  },
  card: {
    flexDirection: 'row',
    marginHorizontal: 8,
    padding: 16,
    borderRadius: 20,
    marginVertical: 10,
    height: 140,
    alignItems: 'center',
  },
  cardImage: {
    width: 50,
    height: 50,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardText: {
    fontSize: 12,
    marginRight:18,
    color: 'black',
    width:"auto",
    fontFamily: 'Nunito',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#DE541E',
    padding: 10,
    borderRadius: 10,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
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

export default StoryTelling;
