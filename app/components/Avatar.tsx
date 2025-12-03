import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert
} from "react-native";
import StepIndicator from "./StepIndicator";
import { useRouter } from "expo-router";
import { useSignup } from "../SignUpProvider";
import axios from 'axios';
export default function Avatar() {
  const [selectedSkin, setSelectedSkin] = useState(2); // Default selection
  const [selectedHair, setSelectedHair] = useState(1); // Default selection
  const [selectedAccessory, setSelectedAccessory] = useState(0); // Default selection

  const skinColors = ["#F3D1C1", "#E6CBA8", "#C99E7D", "#8D5524"]; // Light to dark skin tones
  const hairColors = ["#F0E2D4", "#B5651D", "#8B4513", "#2E2E2E"];
  const avatarAccesory=[''] // Light to dark hair colors
  const router = useRouter();
  const { signupData } = useSignup();
 
  // updateSignupData({selectedAccessory})
  console.log(signupData);
  
const handleSubmit = async () => {
  try {
    const response = await axios.post('http://192.168.0.3:8000/kambere/signup/', signupData); // Pass data directly
    
    if (response.status === 201) {
      Alert.alert("Success", "You have signed up successfully!");
      Alert.alert("Family code", response.data.family_code);
      router.push("/components/Signin"); // Navigate to the dashboard
    } else {
      throw new Error("Signup failed. Please try again.");
    }
  } catch (e) {
    Alert.alert('Error', e.response?.data?.message || e.message || "Something bad happened");
  }
};

return (
  <View style={styles.container}>
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
      </View>
      <View style={{marginRight:25}}>
      <StepIndicator currentStep={4} totalSteps={4}/>
      </View>
      <Text style={styles.title}>Choose Your Avatar</Text>
      <Text style={styles.subtitle}>Create an avatar that symbolizes you.</Text>

      {/* Skin Tone Options */}
      <View style={styles.optionGroup}>
        <Text style={styles.optionTitle}>Choose skin tone.</Text>
        <View style={styles.optionRow}>
          {skinColors.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                { backgroundColor: color },
                index === selectedSkin && styles.selectedOption,
              ]}
              onPress={() => setSelectedSkin(index)}
            />
          ))}
        </View>
      </View>

      {/* Hair Options */}
      <View style={styles.optionGroup}>
        <Text style={styles.optionTitle}>Choose hair color</Text>
        <View style={styles.optionRow}>
          {hairColors.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                { backgroundColor: color },
                index === selectedHair && styles.selectedOption,
              ]}
              onPress={() => setSelectedHair(index)}
            />
          ))}
        </View>
      </View>

      {/* Accessories */}
      <View style={styles.optionGroup}>
        <Text style={styles.optionTitle}>Choose accessories.</Text>
        <View style={styles.optionRow}>
          {skinColors.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                { backgroundColor: color },
                index === selectedSkin && styles.selectedOption,
              ]}
              onPress={() => setSelectedSkin(index)}
            />
          ))}
        </View>
      </View>
      <Text style={{ color: 'blue', textAlign: 'center', fontFamily:'Nunito' }}>Generate Random</Text>

      <TouchableOpacity style={styles.finishButton} onPress={handleSubmit}>
        <Text style={styles.finishText}>Finish</Text>
      </TouchableOpacity>
    </ScrollView>

    {/* Finish Button */}

  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7fbe6",
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  logo: {
    width: 100,
    height: 100,
  },
  content:{

  },

  title: {
    fontSize: 24,
    fontFamily:'Agbalumo',

    color: "#333",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginVertical: 10,
    fontFamily:'Nunito',
  },
  optionGroup: {
    marginVertical: 20,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    marginHorizontal: 20,
  },
  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  option: {
    width: 30,
    height: 30,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#DADADA",
  },
  selectedOption: {
    borderColor: "#3A8528",
    borderWidth: 3,
  },
  accessory: {
    width: 50,
    height: 50,
    margin: 5,
  },
  selectedAccessory: {
    borderWidth: 2,
    borderColor: "#3A8528",
    borderRadius: 50,
  },
  accessoryImage: {
    width: "100%",
    height: "100%",
    borderRadius: 50,
  },
  finishButton: {
    backgroundColor: '#DE541E',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    marginTop: 5,
    paddingHorizontal: 30,
    marginHorizontal: 10,
    marginVertical: 10
  },
  finishText: {
    color: "#FFF",
    fontSize: 18,
    fontFamily:'Nunito',
    
  },
});
