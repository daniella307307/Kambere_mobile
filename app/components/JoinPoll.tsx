import { useRouter } from "expo-router";
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { RadioButton } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { FontAwesome } from "@expo/vector-icons";
const JoinPoll = () => {
  const [answers, setAnswers] = useState({});

  // Questions & Answers
  const questions = [
    {
      id: 1,
      question: "What’s your favorite family holiday memory?",
      options: [
        "A trip we took together",
        "A funny or unexpected moment at home",
        "Celebrating a holiday tradition",
        "Spending time with extended family",
      ],
    },
    {
      id: 2,
      question: "What’s a fun family tradition we should start?",
      options: [
        "Weekly family game nights",
        "Monthly themed dinner nights",
        "Seasonal outdoor adventures",
        "Storytelling nights with everyone’s favorite tales",
      ],
    },
    {
      id: 3,
      question: "What’s your dream family vacation destination?",
      options: [
        "A sunny beach getaway",
        "A snowy mountain retreat",
        "A cultural city adventure",
        "A nature-focused camping trip",
      ],
    },
    {
      id: 4,
      question: "What’s the best way to celebrate a family member’s success?",
      options: [
        "Throw a small party at home",
        "Write a heartfelt note or card",
        "Cook their favorite meal",
        "Plan a fun family outing to celebrate",
      ],
    },
    {
      id: 5,
      question: "What’s a family-friendly activity we haven’t tried yet?",
      options: [
        "Going to a local museum or gallery",
        "Learning a sport or hobby together",
        "Building a family photo album or scrapbook",
        "Hosting a themed dress-up night",
      ],
    },
    {
      id: 6,
      question: "If our family could have a superpower, what would it be?",
      options: [
        "Teleportation for family trips",
        "The ability to communicate telepathically",
        "Super speed for getting chores done",
        "The power to make anyone laugh instantly",
      ],
    },
    {
      id: 7,
      question: "What’s the best way to show appreciation for each other?",
      options: [
        "Say thank you regularly",
        "Spend quality one-on-one time",
        "Surprise each other with small gifts or gestures",
        "Acknowledge each other’s efforts openly",
      ],
    },
    {
      id: 8,
      question: "What’s a skill one family member can teach the rest?",
      options: [
        "Cooking a favorite recipe",
        "Sharing knowledge about a hobby or craft",
        "Teaching a new language or phrases",
        "Showing a unique life hack or skill",
      ],
    },
    {
      id: 10,
      question: "What would be the ultimate family challenge to try?",
      options: [
        "Building something together, like a treehouse or puzzle",
        "Completing an escape room",
        "Running a fun race or obstacle course",
        "Having a talent show featuring everyone",
      ],
    },
    {
      id: 11,
      question: "What makes family dinners special?",
      options: [
        "The delicious food",
        "Sharing stories about our day",
        "Laughing and joking together",
        "Learning something new about each other",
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
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBack}>
          <FontAwesome name="chevron-left" size={18} color="black" />
          <Text style={styles.headerTitle}>Games</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.subtitle}>Family Poll Values Game</Text>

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
      <TouchableOpacity style={styles.submitButton} onPress={()=>{router.push('/components/SuccessFullGame')}}>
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
    paddingBlock:20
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

export default JoinPoll;
