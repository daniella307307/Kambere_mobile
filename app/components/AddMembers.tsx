import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Image } from "react-native";
import StepIndicator from "./StepIndicator";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSignup } from "../SignUpProvider";
const CreateFamilyChannel = () => {
  const [groupName, setGroupName] = useState("");
  const [memberName, setMemberName] = useState("");
  const [memberRole, setMemberRole] = useState("");
  const [members, setMembers] = useState<{ username: string; family_role: string }[]>([]);
  const [fontLoaded, setFontLoaded] = useState(false);

  const { updateSignupData} = useSignup();
  const handleNext=()=>{
    updateSignupData({group_name:groupName,members})
    router.push('/components/Avatar')
  }

  // Set the current step and total steps for StepIndicator
  const currentStep = 3;
  const totalSteps = 4;

  const handleAddMember = () => {
    if (memberName && memberRole) {
       setMembers(prevMembers => [...prevMembers, { username: memberName, family_role: memberRole }]);
       setMemberName("");
       setMemberRole("");
    } else {
      alert("Please fill out both the name and role");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("@/assets/images/logo.png")}
          style={styles.logo}
        />
        {/* StepIndicator Component */}
        <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
        <Text style={styles.stepDescription}>Play, learn and bond</Text>
      </View>

      <Text style={styles.title}>Create Family Channel</Text>
      <Text style={styles.description}>Make your private family group.</Text>

      <View style={styles.inputContainer}>
        <FontAwesome name='users' size={20} color="#ccc" />
        <TextInput
          style={styles.textInput}
          placeholder="Group Name"
          placeholderTextColor="#999"
          value={groupName}
          onChangeText={setGroupName}
        />
      </View>


      <View style={styles.memberSection}>
        <FontAwesome name="plus-circle" size={30} color="#ccc" style={styles.icon} />
        <View style={styles.meberSectionInput}>
        <Text style={styles.titleForm}>Add Member</Text>
        <TextInput
          style={styles.memberInput}
          placeholder="Member Name"
          value={memberName}
          onChangeText={setMemberName}
        />
        <TextInput
          style={styles.memberInput}
          placeholder="Member Role"
          value={memberRole}
          onChangeText={setMemberRole}
        />
        <TouchableOpacity onPress={handleAddMember}>
          <Text style={styles.addButton}>Add</Text>
        </TouchableOpacity>
        </View>
      </View>



      {/* <View style={styles.familyCode}>
        <FontAwesome name='sort-numeric-asc' size={20} color={"#ccc"}/>
        <Text style={styles.familyCodeText}>Generate Family Code</Text>
      </View> */}

      <TouchableOpacity style={styles.continueButton} onPress={handleNext}>
        <Text style={styles.continueButtonText}>Continue →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f7fbe6",
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 20,
    paddingHorizontal: 10,
    marginBottom: 15,
    height: 50,
  },
 
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    marginLeft: 10,
    fontFamily:'Nunito',

  },
  logo: {
    width: 212,
    height: 100,
    resizeMode: "contain",
  },
  stepDescription: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#757575",
    marginBottom: 20,
    textAlign: "center",
    fontFamily:'Nunito',

  },
  title: {
    fontSize: 24,
    fontFamily:'Agbalumo',
    
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#757575",
    marginBottom: 20,
    textAlign: "center",
    fontFamily:'Nunito',

  },
  input: {
    width: "90%",
    padding: 15,
    borderWidth: 1,
    borderColor: "#c4c4c4",
    borderRadius: 8,
    marginBottom: 20,
    fontSize:18,
    backgroundColor: "#fff",
    fontFamily:'Nunito',

  },
  titleForm:{
    alignItems: 'center',  
    padding: 10,
    color:'#757575',
    textAlign:'center',
    fontFamily:'Nunito',

  },
  memberSection: {
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    marginBottom: 10, 
  },
  meberSectionInput:{
    flex:1,
    justifyContent: 'space-between',   
    color:'#ccc',
    fontFamily:'Nunito',

  },
  icon: {
    marginRight: 10, 
  },
  memberInput: {
    flex: 1,
    height: 50,
    borderColor: '#ccc',
    borderBottomWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 10,
    marginBottom: 10, 
    marginTop:10,   
    fontFamily:'Nunito',

  },
  addButton: {
    color: '#0601B4',
    textAlign: 'center',
    fontSize:15,
    fontFamily:'Nunito',


   },
  familyCode: {
    width: "100%",
    padding: 15,
    borderWidth: 1,
    borderColor: "#c4c4c4",
    borderRadius: 20,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  familyCodeText: {
    fontSize: 16,
    color: "#757575",
    marginLeft:10,
  },
  continueButton: {
    backgroundColor: '#DE541E',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    marginTop: 5,
    marginBottom:50,
    width:'100%'
  },
  continueButtonText: {
    color: "#fff",
    fontSize: 18,
    fontFamily:'Nunito',
    
  },
});

export default CreateFamilyChannel;
