import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Icon from 'react-native-vector-icons/FontAwesome6Pro'
export default function Dashboard() {
  const router= useRouter();
  const [selectedMood, setSelectedMood] = useState(null);

  const moods = [
    { name: "Angry", icon: "https://i.pinimg.com/736x/f8/18/03/f81803fc0ff3034b190e95e4cde83157.jpg" },
    { name: "Sad", icon: "https://i.pinimg.com/736x/63/2f/37/632f3773cc54ab9e2fd065ac54ef04d0.jpg" },
    { name: "Happy", icon: "https://i.pinimg.com/736x/08/60/bc/0860bccd2dae41d34432547bd43a9be8.jpg" },
    { name: "Very Happy", icon: "https://i.pinimg.com/736x/dd/95/42/dd95427a1ca5527708d8f72c15438c6a.jpg" },
  ];
  const progressData = [
    {
      month: "Jan",
      progressPoints: [
        { value: 10, color: "#E65100" },
        { value: 45, color: "#FFC107" },
      ],
    },
    {
      month: "Feb",
      progressPoints: [
        { value: 25, color: "#2E7D32" },
        { value: 75, color: "#E65100" },
      ],
    },
    {
      month: "Mar",
      progressPoints: [
        { value: 40, color: "#E65100" },
        { value: 90, color: "#2E7D32" },
      ],
    },
    {
      month: "Apr",
      progressPoints: [
        { value: 50, color: "#2E7D32" },
        { value: 65, color: "#FFC107" },
      ],
    },
    {
      month: "May",
      progressPoints: [
        { value: 30, color: "#E65100" },
        { value: 60, color: "#2E7D32" },
      ],
    },
    {
      month: "Jun",
      progressPoints: [
        { value: 80, color: "#FFC107" },
        { value: 50, color: "#2E7D32" },
      ],
    },
    {
      month: "Jul",
      progressPoints: [
        { value: 60, color: "#2E7D32" },
        { value: 0, color: "#E65100" },
      ],
    },
    {
      month: "Aug",
      progressPoints: [
        { value: 35, color: "#FFC107" },
        { value: 95, color: "#E65100" },
      ],
    },
    {
      month: "Sept",
      progressPoints: [
        { value: 70, color: "#E65100" },
        { value: 45, color: "#FFC107" },
      ],
    },
    {
      month: "Oct",
      progressPoints: [
        { value: 90, color: "#FFC107" },
        { value: 40, color: "#2E7D32" },
      ],
    },
    {
      month: "Nov",
      progressPoints: [
        { value: 50, color: "#FFC107" },
        { value: 80, color: "#E65100" },
      ],
    },
    {
      month: "Dec",
      progressPoints: [
        { value: 0, color: "#FFC107" },
        { value: 60, color: "#2E7D32" },
      ],
    },
  ];


  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.searchInput}>
        <FontAwesome name='search' size={20} color="#808080" />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#808080"
        />
        </View>
        <View style={styles.headerIcons}>
         <TouchableOpacity onPress={()=>{router.push('/components/ProfilePage')}}>
         <Image
            source={require('@/assets/images/profile_avatar.png')}
            style={styles.avatar}
          />
         </TouchableOpacity>
          <TouchableOpacity
            style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 20 }}
          >
            <FontAwesome name="bell-o" size={25} style={{ padding: 4 }} color="#ccc" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>
          Welcome <Text style={styles.welcomeHighlight}>Back</Text>,Angela 👋
        </Text>
      </View>

      {/* Mood Section */}
      <View style={styles.moodSection}>
        <Text style={styles.sectionTitle}>Rate your mood</Text>
        <View style={styles.moodIcons}>
          {moods.map((mood, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.moodItem, selectedMood === index && styles.selectedMood]}
              onPress={() => setSelectedMood(index)}
            >
              <Image
                source={{ uri: mood.icon }}
                style={[
                  styles.moodImage,
                  selectedMood === index && styles.selectedMoodImage,
                ]}
              />
              <Text style={styles.moodText}>{mood.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={styles.progressWrapper}>
        {/* Y-axis */}
        <View style={styles.yAxis}>
          {[100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0].map((value, index) => (
            <Text key={index} style={styles.yAxisLabel}>
              {value}%
            </Text>
          ))}
        </View>

        {/* Progress Bars */}
        <View style={styles.progressBars}>
          {progressData.map((item, index) => (
            <View key={index} style={styles.progressBar}>
              {/* Progress Track */}
              <View style={styles.progressTrack}>
                {item.progressPoints.map((point, pointIndex) => (
                  <View
                    key={pointIndex}
                    style={[
                      styles.progressDot,
                      {
                        bottom: `${point.value}%`, // Position the dot based on the progress value
                        backgroundColor: point.color,
                      },
                    ]}
                  />
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* AI Button */}
      <View style={styles.progressSection}>
        <TouchableOpacity style={styles.aiButton} onPress={()=>{
          router.push('/chat')
        }}>
          <View style={styles.aiButtonContent}>
            <FontAwesome name="edit" size={20} color="#fff" />
            <FontAwesome name="microphone" size={20} color="#fff" />
          </View>
          <Text style={styles.aiButtonText}>Use AI</Text>
        </TouchableOpacity>
      </View>

      {/**
       * Task card
       */}
      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>
          <Text style={styles.welcomeHighlight}>Assigned</Text> Tasks
        </Text>
      </View>
      <View style={styles.card}>
        <View style={styles.headerCard}>
          <Image
            source={{ uri: 'https://i.pinimg.com/1200x/b1/48/c8/b148c8e408b6398af654155cd12ad431.jpg' }} // Replace with actual avatar link or asset
            style={styles.avatar}
          />

        </View>
        <View>
          <Text style={styles.userName}>Lorie Angella</Text>
          <Text style={styles.task}>Cleaning Dishes</Text>
          <View style={{ display: 'flex', flexDirection: 'row', marginTop: 25, alignItems: 'center' }}>
            <Text style={styles.status}>Completed</Text>
            <Text style={styles.date}>{`Date: 30/11/2024`}</Text>
          </View>
        </View>
      </View>
      {/**
       * Join a new Challenge
       */}
      <View style={styles.welcome }>
        <Text style={styles.welcomeText}>
          <Text style={styles.welcomeHighlight}>Join New</Text> Challenge
        </Text>
      </View>
      <View>
        <View style={styles.cardText}>
          <Text style={styles.headerText}>Challenge time 🎉</Text>
          <Text style={styles.titleText}>Organize your Sunday</Text>
          <Text style={styles.descriptionText}>
            A family quiz to solve different case scenarios of arranging a perfect family Sunday
          </Text>
          <Text style={styles.footerText}>Prepared by MIGEPROF</Text>
          <View style={styles.horizontalLine} />
          <View style={styles.countdownContainer}>
            <Text style={styles.countdownText}>Count Down</Text>
            <View style={styles.timerContainer}>
              <View style={styles.timeBlock}>
                <Text style={styles.timeValue}>02</Text>
                <Text style={styles.timeLabel}>Days</Text>
              </View>
              <View style={styles.timeBlock}>
                <Text style={styles.timeValue}>15</Text>
                <Text style={styles.timeLabel}>Hours</Text>
              </View>
              <View style={styles.timeBlock}>
                <Text style={styles.timeValue}>39</Text>
                <Text style={styles.timeLabel}>Minutes</Text>
              </View>
              <View style={styles.timeBlock}>
                <Text style={styles.timeValue}>07</Text>
                <Text style={styles.timeLabel}>Seconds</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.joinButton} onPress={()=>{router.replace('/components/Challenges')}}>
            <Text style={styles.buttonText}>Join Now!</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>
          <Text style={styles.welcomeHighlight}>Tip of</Text> The day
        </Text>
      </View>
      <View>
        <View style={styles.cardText}>
          <Text style={styles.quoteText}>
            Conflicts destroys the bond, harmony and hardens it
          </Text>
          <Text style={styles.sectionTitle}>Read related articles</Text>
          <View style={styles.articles}>
            <Image source={require('@/assets/images/remain.jpg')} style={styles.contentImageArticle} />
            <Image source={require('@/assets/images/dear.jpg')} style={styles.contentImageArticle} />
            <Image source={require('@/assets/images/issue.jpg')} style={styles.contentImageArticle} />
          </View>
        </View>
      </View>
      <View style={styles.welcome}>
        <Text style={styles.welcomeText}>
          Popular <Text style={styles.welcomeHighlight}>Content</Text>
        </Text>
      </View>
      <View style={styles.content}>
        <View style={styles.leftColumn}>
          <Text style={styles.guide}>The ultimate Anti-GBV guide</Text>
          <Image source={require('@/assets/images/remain.jpg')} style={styles.contentImage} />
          <Text style={styles.guide}>MIGEPROF Article</Text>
        </View>
        <View style={styles.rightColumn}>
          <View>
            <View style={styles.ratingContainer}>
              <Text style={styles.title}>Pass the spoon challenge</Text>
              <View style={{ display: 'flex', flexDirection: 'row',alignItems:'center',marginTop:'100' }}>
                <Text style={styles.guide}>4.7
                  <FontAwesome size={20} color="black" name="star" />
                </Text>

                <Text style={{fontSize:10, fontWeight:'bold',  marginLeft:5}}>GBV <Text>Tournament</Text>
                </Text>
              </View>
            </View>
          </View>
          <View>
            <View style={styles.viewsContainer}>
              <Text style={styles.title}>Parent-children communication</Text>
              <View style={{ display: 'flex', flexDirection: 'row',marginTop:'30'  }}>
                <Text style={styles.guide}>150 Views</Text>
                <Text style={{fontSize:10, fontWeight:'bold', marginLeft:17,marginTop:'10'  }}>Book</Text>
              </View>
            </View>
          </View>
        </View>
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 70,
    marginBottom: 50,
    fontFamily:"Nunito",
  },
  searchInput: {
    borderColor:'#ccc',
    borderRadius: 15,
    borderWidth: 1,
    paddingHorizontal: 15,
    height: 40,
    fontSize: 16,
    marginRight: 10,
    alignItems: "center",
    width:246,
    display:'flex',
    flexDirection:"row",
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    padding:2,
    borderColor:'#000',
    borderWidth: 1,
  },
  welcome: {
    marginVertical: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
  },
  welcomeHighlight: {
    fontWeight: "bold",
    color: "#DE541E",
  },
  moodSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 20,
  },
  moodIcons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  moodItem: {
    alignItems: "center",
  },
  moodImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  selectedMood: {
    borderRadius: 30,
  },
  selectedMoodImage: {
    borderWidth: 2,
    borderColor: "green",
    borderRadius: 30,
  },
  moodText: {
    fontSize: 14,
    color: "#000",
  },
  progressSection: {
    marginBottom: 20,
  },
  progressBars: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 5,
  },
  progressBar: {
    width: 30,
    alignItems: "center",
  },

  progressTrack: {
    width: 0.5,
    borderWidth: 0.5,
    borderStyle: 'dashed',
    borderColor: '#AAAAAA',
    height: 350,
    justifyContent: "flex-end",
  },
  progressWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  yAxis: {
    marginRight: 5,
    justifyContent: "space-between",
    height: 350,
  },

  yAxisLabel: {
    fontSize: 12,
    color: "#757575",
  },
  progressFill: {
    borderRadius: 5,
    backgroundColor: "#E0E0E0",
  },
  progressDot: {
    position: "absolute",
    left: -4,
    width: 7,
    height: 20,
  },
  aiButton: {
    backgroundColor: "#F5A623",
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    width: 60,
    height: 60,
    alignSelf: "flex-end",
    marginTop: -75
  },
  aiButtonContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  aiButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 5,
  },
  card: {
    backgroundColor: '#2A4D14',
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    height: 150,
    elevation: 10,
    shadowColor: '#629A3F',
    shadowOffset: { width: 0, height: 500 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  task: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 25,
  },
  status: {
    color: '#fff', 
    fontSize: 14,
    fontWeight: 'black',
    marginRight: "25%"
  },
  date: {
    color: '#ffff', 
    fontSize: 14,
    alignItems: 'flex-end'
  },
  horizontalLine: {
    height: 1,
    backgroundColor: '#000',
    marginVertical: 10,
    width: '100%',
  },
  newText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f95c1c',
    marginBottom: 10,
  },
  cardText: {
    width: '100%',
    backgroundColor: '#f9ffe2',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  titleText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 16,
    color: '#000',
    marginVertical: 10,
  },
  footerText: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'right',
    alignSelf: 'stretch',
  },

  countdownContainer: {
    marginVertical: 25,
  },
  countdownText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  timerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  
  },
  timeBlock: {
    alignItems: 'center',
  },
  timeValue: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  timeLabel: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
  },
  joinButton: {
    backgroundColor: '#F5A623',
    paddingVertical: 10,
    borderRadius: 20,
    width: 141,
    height: 45,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  buttonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  quoteText: {
    marginVertical: 20,
    fontSize: 18,
  },
  articles: {
    display: 'flex',
    flexDirection: 'row',
    width:'100%',
    justifyContent: "space-between"
  },
  contentImageArticle: {
    width: 95,
    height: 90,
    borderRadius: 10,
    backgroundPosition:'center'
  },
  content: {
    flexDirection: 'row',  
    justifyContent: 'space-between',  
    width:'100%'
  },
  leftColumn: {
    flex: 1,
    marginRight: 15,
    padding: 20,
    borderRadius: 20,
    width:50,
    backgroundColor: '#FFCF7F',
    height: 350
  },
  rightColumn: {
    flex: 1,
    paddingLeft: 10,
  },
  guide: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 5,
  },
  contentImage: {
    width: '100%',
    height: 200,
    borderRadius: 20,
    marginVertical: 10,
  },
  ratingContainer: {
    marginBottom: 15,
    backgroundColor: '#FFCF7F',
    padding: 10,
    borderRadius: 20,
    height: 205,
    width:"100%",
  },
  viewsContainer: {
    marginBottom: 15,
    backgroundColor: '#FFCF7F',
    padding: 10,
    borderRadius: 20,
    height: 130,
    width:"100%",
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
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
