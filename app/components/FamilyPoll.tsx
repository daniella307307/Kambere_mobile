import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
const FamilyPoll = () => {
  const router= useRouter();
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <FontAwesome name='chevron-left' color={'#000'} size={18} style={{marginLeft:20}}/>
        <Text style={styles.headerText}>Games</Text>
      </View>

      {/* Family Poll Section */}
      <View style={styles.pollContainer}>
        <Text style={styles.pollTitle}>
          <Text style={styles.pollHighlight}>Family Poll </Text>
          <Text style={styles.pollSubtitle}>Values Game</Text>
        </Text>

        {/* Invite Button */}
        <TouchableOpacity style={styles.inviteButton}>
          <Text style={styles.inviteButtonText}>Invite family members</Text>
        </TouchableOpacity>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>Today's Title:</Text>
          <Text style={styles.descriptionText}>Weekend Family Activities</Text>
        </View>

        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>Description:</Text>
          <Text style={styles.descriptionText}>
            Help decide what your family's next weekend activity will be. Cast
            your vote and see what others think!
          </Text>
        </View>

        {/* Join The Poll Button */}
        <TouchableOpacity style={styles.pollButton} onPress={()=>{router.push('/components/JoinPoll')}}>
          <Text style={styles.pollButtonText}>Join The Poll</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff"
  },
  header: {
    paddingTop: 30,
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent: 'flex-start',
  },
  headerText: {
    fontSize: 20,
    fontFamily:"Agbalumo",
    color: "#000",
  },
  pollContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  pollTitle: {
    fontSize: 24,
    fontFamily:"Agbalumo",
    paddingVertical:20
  },
  pollHighlight: {
    color: "#E4572E",
    fontFamily:"Agbalumo",
  },
  pollSubtitle: {
    color: "#000",
  },
  inviteButton: {
    backgroundColor: "#E4572E",
    borderRadius: 10,
    height:50,
    alignItems: "center",
    textAlign:'center',
    marginVertical:20
  },
  inviteButtonText: {
    color: "#fff",
    fontSize: 18,
    marginTop:10,
    fontFamily:"Nunito",
  },
  descriptionContainer: {
    flexDirection: "row",
    marginTop: 15,
  },
  descriptionTitle: {
    fontWeight: "700",
    marginRight: 5,
    fontSize:18
  },
  descriptionText: {
    flexShrink: 1,
    fontFamily:"Nunito",
    fontSize:16
  },
  pollButton: {
    backgroundColor: "#2D5017",
    borderRadius: 10,
    marginTop:30,
    height:50,
    alignItems: "center",
  },
  pollButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginTop:10,
    fontFamily:"Nunito",
  },
});

export default FamilyPoll;
