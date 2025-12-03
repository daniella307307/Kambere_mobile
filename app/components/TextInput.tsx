import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Image,
  Pressable,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router'

const Textinput = () => {
  const questions = [
    {
      id: '1',
      text: 'What can I do when I am violated by a government official?',
      color: '#FFD2BA',
    },
    {
      id: '2',
      text: 'What is the toll free number for road traffic violations?',
      color: '#E1E2F6',
    },
    {
      id: '3',
      text: 'How can I take care of my family in terms of spending time with them?',
      color: '#FFEBAE',
    },
  ];
const router=useRouter();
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

      {/* Questions Grid */}
      <FlatList
        data={questions}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.cardWrapper}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: item.color }]}>
            <Text style={styles.cardText}>{item.text}</Text>
          </View>
        )}
      />

      {/* Input and Send Button */}
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Ask Anything ..." placeholderTextColor="#888" />
        <TouchableOpacity style={styles.sendButton}>
          <FontAwesome name='send' size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/')}}>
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
    marginTop:20,
    marginBottom:20
  },
  headerText: {
    fontSize: 18,
    marginLeft: 8,
    fontFamily:"Agbalumo",
  },
  iconSection: {
    alignItems: 'center',
    marginVertical: 10,
  },
  bulbIcon: {
    marginBottom: 15,
    width:40,
    height:40
  },
  linkText: {
    color: 'blue',
    textDecorationLine: 'underline',
    fontSize: 12,
    fontFamily:"Nunito",
  },
  cardWrapper: {
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 16,
    marginTop:16,
    height:120
  },
  card: {
    flex: 1,
    marginHorizontal: 8,
    padding: 16,
    borderRadius: 20,
    justifyContent: 'center',
  },
  cardText: {
    fontSize: 14,
    color: 'black',
    fontFamily:"Nunito",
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
    fontFamily:"Nunito",
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: '#B9C0C9',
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
    marginTop: 4,
  },
});

export default Textinput;