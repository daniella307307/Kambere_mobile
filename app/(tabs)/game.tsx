import React, { Component, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  ImageBackground,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import ChallengeCard from "../components/ChallengeCard";
import FamilyPoll from "../components/FamilyPoll";
import { router } from "expo-router";
import StoryTelling from "../components/StoryTelling";

export default function GameScreen() {
  const [searchText, setSearchText] = useState("");
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);

  const gamesData = [
    {
      id: "1",
      title: "Family Values Poll",
      description: "A poll where members vote on various topics.",
      howToPlay: "Discuss the poll topics and vote as a group.",
      participants: "2+ family members",
      color: "#E1E2F6",
      component:'/components/FamilyPoll'
    },
    {
      id: "2",
      title: "Story Telling",
      description: "Families can spend time listening to educative stories.",
      howToPlay: "Choose a story and take turns narrating.",
      participants: "All family members",
      color: "#FFD2BA",
      component:'/components/StoryTelling'
    },
    {
      id: "3",
      title: "True or False",
      description: "Answer questions right to win.",
      howToPlay: "Listen to statements and guess if they are true or false.",
      participants: "2+ family members",
      color: "#FFD2BA",
      component:'/components/FamilyPoll'
    },
    {
      id: "4",
      title: "Memory Matching Game",
      description:
        "A classic memory game where players match pairs of cards related to a chosen topic.",
      howToPlay: "Flip cards to find matching pairs.",
      participants: "2+ family members",
      color: "#F8C36B",
      component:'/components/FamilyPoll'
    },
    {
      id: "5",
      title: "Trivia Quizzes",
      description:
        "Create quizzes about general knowledge, family history, or topics related to values and life skills.",
      howToPlay: "Answer quiz questions within a time limit.",
      participants: "2+ family members",
      color: "#EFFFC4",
      component:'/components/StoryTelling'
    },
  ];

  const filteredGames = gamesData.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const openModal = (game) => {
    setSelectedGame(game);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedGame(null);
  };

  const renderGameCard = ({ item }) => (
    <View style={[styles.card, { backgroundColor: item.color }]}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDescription}>{item.description}</Text>

      {/* Play Button */}
      <TouchableOpacity
        style={styles.playButton}
        onPress={() => openModal(item)}
      >
        <FontAwesome
          name="gamepad"
          size={20}
          color="white"
          style={{ marginRight: 8 }}
        />
        <Text style={styles.playButtonText}>Play Now</Text>
      </TouchableOpacity>
    </View>
  );


    return (
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerBack}>
            <FontAwesome name="chevron-left" size={18} color="black" />
            <Text style={styles.headerTitle}>Games</Text>
          </TouchableOpacity>
        </View>
    
        {/* Search */}
        <View style={styles.headerSearch}>
          <TextInput
            placeholder="Search games..."
            style={styles.searchInput}
            placeholderTextColor="#A9A9A9"
            value={searchText}
            onChangeText={(text) => setSearchText(text)}
          />
          <FontAwesome
            name="bars"
            size={18}
            color="#e8e8e8"
            style={{
              backgroundColor: "white",
              padding: 10,
              borderRadius: 50,
              marginLeft: 5,
            }}
          />
        </View>
    
        <Text style={{ color: "#ccc", fontSize: 12, marginHorizontal: 20 }}>
          No filter applied
        </Text>
    
        {/* Background with Overlay */}
        <View style={styles.bgContainer}>
          <ImageBackground
            source={require("@/assets/images/bg.png")}
            style={styles.imageBackground}
            imageStyle={{ borderRadius: 20 }}
          >
            <View style={styles.overlayContainer}>
              <Text style={styles.headerTitleWhite}>
                Have Fun and strengthen your family bonds!
              </Text>
              <Text style={styles.headerSubtitle}>
                Check out all of our different games and play with the ones you love
              </Text>
            </View>
          </ImageBackground>
        </View>
    
        {/* Games List */}
      
        <FlatList
          data={filteredGames}
          renderItem={renderGameCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.flatListContainer}
          nestedScrollEnabled={true}
        />
    
     
        {/* Modal */}
        {selectedGame && (
          <Modal
            visible={isModalVisible}
            animationType="fade"
            transparent={true}
            onRequestClose={closeModal}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{selectedGame.title}</Text>
                <Text style={styles.modalDescription}>
                  {selectedGame.description}
                </Text>
                <Text style={styles.modalDetail}>
                  <Text style={styles.boldText}>How to Play: </Text>
                  {selectedGame.howToPlay}
                </Text>
                <Text style={styles.modalDetail}>
                  <Text style={styles.boldText}>Participants: </Text>
                  {selectedGame.participants}
                </Text>
                <View style={styles.btnContainer}>
                  {/* Play Button */}
                  <TouchableOpacity
                    style={styles.playButton}
                    onPress={() => {
                      router.push(selectedGame.component);
                    }}
                  >
                    <FontAwesome
                      name="gamepad"
                      size={20}
                      color="white"
                      style={{ marginLeft: 8 }}
                    />
                    <Text style={styles.playButtonText}>Play Now</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                    <FontAwesome name="close" size={24} color="#000" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        )}
        <ChallengeCard />
      </ScrollView>
    );
  
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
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
    fontSize: 18,
    marginLeft: 10,
    fontFamily:"Agbalumo",
  },

  headerSearch: {
    marginHorizontal: 16,
    marginTop: 20,
    display: 'flex',
    flexDirection: 'row',
    alignItems: "center",
  },
  searchInput: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 45,
    fontSize: 16,
    borderWidth: 1,
    width: "90%",
    borderColor: "#DDD",
    fontFamily:"Nunito",
  },
  flatListContainer: {
    paddingHorizontal: 16,
    marginTop: 50
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
  card: {
    flex: 1,
    marginHorizontal: 8,
    borderRadius: 10,
    padding: 16,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: "#666",
    fontFamily:"Nunito",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalDescription: {
    fontSize: 16,
    marginBottom: 10,
    fontFamily:"Nunito",
  },
  modalDetail: {
    fontSize: 14,
    marginBottom: 5,
    fontFamily:"Nunito",
  },
  boldText: {
    fontWeight: "bold",
    textAlign:'left'
  },
  closeButton: {
    backgroundColor: "#EEE",
    marginLeft: 8 ,
    padding:8,
    marginTop:10,
    borderRadius: 10,
  },
  imageBackground: {
    zIndex: 1,
    marginTop: 20
  },
  overlayContainer: {
    backgroundColor: 'green',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    height: 200,
    zIndex: -1,
  },
  headerTitleWhite: {
    color: 'white',
    fontSize: 20,
    fontFamily:"Nunito",
    marginBottom: 10,
  },
  headerSubtitle: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
    fontFamily:"Nunito",
  },
  bgContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    padding: 10,
    backgroundColor: "#DE541E",
    borderRadius: 15,
  },
  playButtonText: {
    color: "white",
    fontSize: 14,
    fontFamily:"Nunito",
  },
  btnContainer:{
    flexDirection:'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
});
