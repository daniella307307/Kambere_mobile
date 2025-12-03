import { useRouter } from "expo-router";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { RadioButton } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { FontAwesome } from "@expo/vector-icons";
export default function Challenges () {
  const [answers, setAnswers] = useState({});

  // Questions & Answers
  const questions = [
    {
      id: 1,
      question: "What’s the best activity to strengthen family bonds?",
      options: [
        "Movie night with snacks",
        "Outdoor picnic in the park",
        "Playing board games at home",
        "Cooking a family meal together",
      ],
    },
    {
      id: 2,
      question: "What value should be emphasized during family time?",
      options: [
        "Teamwork and cooperation",
        "Patience and understanding",
        "Creativity and fun",
        "Listening and empathy",
      ],
    },
    {
      id: 4,
      question: "How Do We Encourage Each Other?",
      options: [
        "Spend quality time together",
        "Words of encouragement and praise",
        "Help with tasks or chores",
        "Listen and offer advice only when asked",
      ],
    },
    {
      id: 5,
      question: "What’s the best way to make a rainy day fun for the family?",
      options: [
        "Have an indoor treasure hunt",
        "Create art and crafts together",
        "Watch a classic movie together",
        "Bake cookies or make a new recipe as a team",
      ],
    },
    {
      id: 6,
      question: "What’s the best approach when family members disagree?",
      options: [
        "Have an open conversation",
        "A neutral family member to mediate",
        "Take a break and later discuss calmly",
        "Listen to everyone’s point of view before deciding",
      ],
    },
    {
      id: 7,
      question: "Family Goals for the Year",
      options: [
        "Start a new family tradition",
        "Learn a new skill together, like cooking or a language",
        "Take a family trip, even if it’s local",
        "Volunteer together for a cause we care about",
      ],
    },
  ];

  // Handle Option Selection
  const handleSelection = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };
const router = useRouter()
  return (
    <View style={styles.container}> 
      <Text style={styles.subtitle}>Weekly Challege</Text>

      {/* Questions */}
      <ScrollView>
        {questions.map((q) => (
          <View key={q.id} style={styles.card}>
            <Text style={styles.questionText}>
              Q.{q.id}. {q.question}
            </Text>
            {q.options.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.option}
                onPress={() => handleSelection(q.id, option)}
              >
                <RadioButton
                  value={option}
                  status={answers[q.id] === option ? "checked" : "unchecked"}
                  color="#FF4500"
                />
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={()=>{router.push('/components/MigeProfChallenge')}}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingTop: 40,
    justifyContent:'center'
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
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
  subtitle: {
    fontSize: 24,
    marginLeft: 20,
    marginBottom: 10,
    color: "#FF4500",
    padding:20,
    fontFamily:"Agbalumo",
  },
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 10,
    elevation: 2,
    paddingBlock:20,
   
  },
  questionText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  optionText: {
    fontSize: 16,
    color: "#333",
    fontFamily:"Nunito",
  },
  submitButton: {
    backgroundColor: "#2E6C2E",
    paddingVertical: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: {
    color: "#FFF",
    fontSize: 18,
    fontFamily:"Nunito",

  },
 
});

