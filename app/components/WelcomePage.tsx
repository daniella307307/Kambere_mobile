import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Clipboard from "expo-clipboard";

export default function WelcomePage() {
  const [familyCode, setFamilyCode] = useState("ABC123"); // Initial family code
  const [inputText, setInputText] = useState("");
   const router= useRouter();
  const copyToClipboard = () => {
    Clipboard.setStringAsync(familyCode);
    Alert.alert("Copied to Clipboard", "The family code has been copied.");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hurray!</Text>
        <Text style={styles.subtitle}>Your Account Is</Text>
        <Text style={styles.subtitleHighlight}>Ready To Go</Text>
      </View>

      {/* Description Section */}
      <View style={styles.body}>
        <Text style={styles.description}>
          Immerse into a transformative journey with your family.
        </Text>
        <Text style={styles.description}>
          Spend quality time with your loved ones, and strengthen your bond.
        </Text>
        <Text style={styles.familyCodeLabel}>Your Family Code:</Text>
      {/* Family Code Section */}
       <View style={{flexDirection:'row'}}>
       <View style={styles.inputContainer}>
       <Text style={styles.familyCode}>{familyCode}</Text>
        
      </View>
      <TouchableOpacity onPress={copyToClipboard} style={styles.copyButton}>
          <FontAwesome name="copy" color={"#ccc"} size={30} />
        </TouchableOpacity>
       </View>
      </View>
      
      {/* Continue Button */}
      <TouchableOpacity style={styles.continueButton} onPress={()=>{router.push('/components/Signin')}}>
        <Text style={styles.continueButtonText}>Continue →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FBE6",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 40,
  },
  header: {
    width: "100%",
    alignItems: "center",
    backgroundColor: "#F7FBE6",
    paddingBottom: 20,
    marginTop: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#DE541E",
    fontFamily: "Cochin",
  },
  subtitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000",
    fontFamily: "Cochin",
  },
  subtitleHighlight: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#DE541E",
    fontFamily: "Cochin",
  },
  body: {
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom: 40,
  },
  description: {
    fontSize: 18,
    color: "#000",
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 2,
    paddingHorizontal: 15,
    lineHeight: 22,
  },
  familyCodeContainer: {
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#C4C4C4",
    width:'100%',
    marginBottom: 20,
    textAlign:'center'
  },
  familyCodeLabel: {
    fontSize: 16,
    color: "#757575",
    fontWeight: "bold",
    marginVertical: 25,
  },
  familyCode: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#757575",
    textAlign:'center',
    width:'100%',
  },
  copyButton: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderColor:'#ccc',
    borderWidth: 1,
  },
  copyButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  inputContainer: {
    flexDirection: "row",
    height: 50,
    borderRadius: 15,
    alignItems: "center",
    justifyContent:'space-between',
    width: "70%",
    backgroundColor: "#FFFFFF",
    marginRight:3,
    textAlign:'center',
    borderWidth: 1,
    borderColor: "#C4C4C4",
    paddingHorizontal: 5,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#000",
    paddingVertical: 5,
  },
  sendButton: {
    backgroundColor: "#FF5722",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  continueButton: {
    backgroundColor: "#FF5722",
    width: "90%",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  continueButtonText: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
