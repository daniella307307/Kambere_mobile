import React, { useState,useEffect } from 'react';
import { ScrollView, View, Image, StyleSheet, TouchableOpacity, FlatList, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';
import axios from 'axios'



const FamilyOverview = () => {
    const[ contacts, setContacts] = useState([])
  
    const [activeTab, setActiveTab] = useState("Family Overview");
    const fetchContacts = async () => {
        try {
          const response = await axios.get('http://192.168.56.1:8000/kambere/family-members');
          setContacts(response.data);  
        } catch (error) {
          console.error('Error fetching contacts', error);
        }
      };
      useEffect(() => {
        // Fetch the contacts on component mount
        fetchContacts();
    }, []);

    const renderItem = ({ item }) => (
       <View style={styles.itemsContainer}>
       
         <TouchableOpacity style={styles.itemContainer}>
            <Image source={item.avatar} style={styles.avatarIcon} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.arrow}>{'>'}</Text>
        </TouchableOpacity>
   
       </View>
    );

    return (
        <ScrollView>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerback}>
                    <FontAwesome name="chevron-left" size={18} color="black" />
                    <Text style={styles.headerText}>Profile</Text>
                </TouchableOpacity>
                <FontAwesome name="gear" size={20} color="#ccc" style={styles.settings} />
            </View>

            {/* Profile Image */}
            <View style={styles.avatarContainer}>
                <Image source={require('@/assets/images/profile_avatar.png')} style={styles.avatar} />
            </View>

            {/* Profile Details */}
            <View style={styles.profileDetails}>
                <View style={styles.detailRow}>
                    <Text style={styles.profileDetail}>
                        Username: <Text style={styles.profileDetailLight}>Rutikanga Angela</Text>
                    </Text>
                    <FontAwesome name="edit" size={16} color="#808080" style={styles.editIcon} />
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.profileDetail}>
                        Age: <Text style={styles.profileDetailLight}>28</Text>
                    </Text>
                    <Text style={styles.profileDetail}>
                        Role: <Text style={styles.profileDetailLight}>Mother</Text>
                    </Text>
                </View>
                <Text style={styles.profileDetail}>
                    Contacts: <Text style={styles.profileDetailLight}>079309379</Text>
                </Text>
            </View>

            {/* Tabs */}
            <View style={styles.overView}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === "Family Overview" && styles.activeTab]}
                    onPress={() => setActiveTab("Family Overview")}
                >
                    <FontAwesome name="users" size={24} color={activeTab === "Family Overview" ? "#DE541E" : "#888"} />
                    <Text style={[styles.tabText, activeTab === "Family Overview" && styles.activeText]}>Family Overview</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.tab, activeTab === "Achievements" && styles.activeTab]}
                    onPress={() => {
                        setActiveTab("Achievements");
                        router.push('/components/Achievements');
                    }}
                >
                    <FontAwesome name="trophy" size={24} color={activeTab === "Achievements" ? "#DE541E" : "#888"} />
                    <Text style={[styles.tabText, activeTab === "Achievements" && styles.activeText]}>Achievements</Text>
                </TouchableOpacity>
            </View>

            {/* Add New Member Section */}
            <View style={styles.newTaskSection}>
                <TouchableOpacity style={styles.addButton}>
                    <FontAwesome name="plus" size={24} color="white" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.addButtonText}>Add A New Member</Text>
                    <Text style={styles.addButtonSubText}>Create your custom family group</Text>
                </View>
            </View>

            {/* Contact List */}
            <View style={{display:'flex',flexDirection:'row',padding:20 ,alignItems:"center",width:'95%', borderRadius:20, justifyContent:'space-between', backgroundColor:"#fff", marginHorizontal:10}}>
               <Text style={{fontSize:16, fontWeight:'bold'}}>Rutikanga family</Text>
               <Text style={{textDecorationLine:'underline', fontFamily:'Nunito'}}> View family Tree</Text>
            </View>
            <FlatList data={contacts} keyExtractor={(item) => item.id} renderItem={renderItem} />
            <Text style={{fontSize:20, fontFamily:'Agbalumo', margin:20}}>Family Stats</Text>
            <View style={{padding:10}}>
                <Text style={{fontSize:18,  padding:10}}>Creation Date:       <Text style={{fontFamily:'Nunito',display:'flex',  alignSelf:'flex-end'}}>     04/11/2024</Text></Text>
                <Text style={{fontSize:18, padding:10}}>Group Size:          <Text  style={{fontFamily:'Nunito',display:'flex',  alignSelf:'flex-end'}}>    6 members</Text></Text>
                <Text style={{fontSize:18,  padding:10}}>Activity Level:      <Text  style={{fontFamily:'Nunito',display:'flex',  alignSelf:'flex-end'}}>   40%</Text></Text>
                <Text style={{fontSize:18, padding:10}}>Interaction rate:    <Text  style={{fontFamily:'Nunito',display:'flex',  alignSelf:'flex-end'}}>  59%</Text></Text>
            </View>
            
            {/* Bottom Navigation */}
            <View style={styles.navBar}>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/components/Dashboard')}>
                    <FontAwesome name="home" size={24} color="gray" />
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(tabs)/tasks')}>
                    <FontAwesome name="file-o" size={24} color="gray" />
                    <Text style={styles.navText}>Tasks</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(tabs)/chat')}>
                    <FontAwesome name="android" size={24} color="orange" />
                    <Text style={[styles.navText, { color: 'orange' }]}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(tabs)/game')}>
                    <FontAwesome name="gamepad" size={24} color="gray" />
                    <Text style={styles.navText}>Games</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(tabs)/map')}>
                    <FontAwesome name="map" size={24} color="gray" />
                    <Text style={styles.navText}>Map</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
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
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
        marginTop: 20,
        marginBottom: 20
    },
    headerback: {
        flexDirection: 'row',
        alignContent: 'center',
        alignItems: 'center',
    },
    headerText: {
        fontSize: 20,
        marginLeft: 8,
        fontFamily:"Agbalumo"
    },
    settings: {
        padding: 4,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 10
    },
    avatar: {
        height: 198,
        width: 198,

    },
    profileDetails: {
        flex: 1,
        justifyContent: 'center',
        padding: 10,
        backgroundColor: '#f9f9f9',
        borderRadius: 20,

    },
    profileDetail: {
        fontWeight: 'bold',
        fontSize: 16,
        marginVertical: 5
    },
    profileDetailLight: {
        fontWeight: 'light'
    },
    tabs: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 10,
        marginHorizontal: 10,
    },
    addMember: {
        marginHorizontal: 15,
        marginVertical: 10,
        backgroundColor: '#f6f6d6',
        padding: 10,
        borderRadius: 8,
    },
    overView: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        padding: 10,
        backgroundColor: "#f9f9f9",
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
        marginVertical: 10
    },
    tab: {
        alignItems: "center",
        paddingVertical: 10,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: "#2A4D14",
    },
    tabText: {
        marginTop: 5,
        fontSize: 14,
        color: "#888",
        fontFamily:"Nunito"
    },
    activeText: {
        color: "#2A4D14",
        fontWeight: "bold",
    },
    titleText: {
        fontSize: 22,
        fontWeight: "bold",
        color: '#000',
        marginVertical: 20,
    },
    navBar: {
        flexDirection: 'row',
        justifyContent: 'space-around', // Evenly space items
        alignItems: 'center', // Center icons and text
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        width: '100%', // Ensure it spans the screen width
        backgroundColor: '#FFF', // Optional: Set background color
        // position: 'absolute',
        // bottom: 0,
    },
    navItem: {
        alignItems: 'center',
        flex: 1, // Optional: Give equal space to each item
    },
    navText: {
        fontSize: 12,
        color: 'gray',
        marginTop: 4,
        textAlign: 'center', // Ensure text stays centered
    },
    newTaskSection: {
        alignItems: 'center',
        marginBottom: 20,
        display: "flex",
        flexDirection: 'row',
        marginHorizontal: 20,
        marginVertical: 20
    },
    addButton: {
        backgroundColor: '#2A4D14',
        width: 40,
        height: 40,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20,
    },
    addButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: "#000"
    },
    addButtonSubText: {
        fontSize: 14,
        color: '#000',
        fontFamily:'Nunito'
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        backgroundColor:'#FFF',
    },
    itemsContainer:{
        marginHorizontal:10,
        borderRadius:20,
        backgroundColor:'#fff'
    },
    name: {
        flex: 1,
        fontSize: 18,
        marginLeft: 15,
    },
    arrow: {
        fontSize: 20,
        color: '#aaa',
    },
    avatarIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    avatarContainer: {
        alignItems: 'center',
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 5,
    },
    editIcon: {
        marginLeft: 50,
    },
});

export default FamilyOverview;
