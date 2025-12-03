import React, { useState } from 'react';
import { ScrollView, View, Image, StyleSheet, TouchableOpacity, SafeAreaView, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import MilestoneTracker from './MilestomeTracker';
import HorizontalTracker from './HorizontalTracker';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

function ProfilePage({ icon, title, isActive }) {
    const handleSubmit = ()=>{
        AsyncStorage.removeItem('userToken')
        AsyncStorage.removeItem('userToken')
        router.replace('/components/Signin')
    }
    
    const [activeTab, setActiveTab] = useState("Achievements");
    return (
        <ScrollView>
            <View style={styles.header}>
                <TouchableOpacity style={styles.headerback}>
                    <FontAwesome name="chevron-left" size={18} color="black" />
                    <Text style={styles.headerText}>Profile</Text>
                </TouchableOpacity>
                <FontAwesome name='gear' size={20} color={"#ccc"} style={styles.settings} />
            </View>

            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Image
                    source={require('@/assets/images/profile_avatar.png')}
                    style={styles.avatar}
                />
            </View>
            <View style={styles.profileDetails}>
                <View style={{ display: 'flex', alignItems: 'center', flexDirection: 'row' }}>

                    <Text style={styles.profileDetail}>Username<Text style={styles.profileDetailLight}>:Rutikanga Angela</Text></Text>
                    <FontAwesome name="edit" size={16} color={'#808080'} style={{ marginLeft: 50 }} />
                </View>
                <View style={{ display: 'flex', alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={styles.profileDetail}>Age<Text style={styles.profileDetailLight}>:28</Text></Text>
                    <Text style={styles.profileDetail}> Role <Text style={styles.profileDetailLight}>:Mother</Text></Text>
                </View>
                <Text style={styles.profileDetail} > Contacts <Text style={styles.profileDetailLight}>:079309379</Text></Text>
            </View>
             <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                      <Text style={styles.buttonText}>Logout</Text>
                    </TouchableOpacity>
            
            {/* Tabs */}
            <View style={styles.overView}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === "Family Overview" && styles.activeTab]}
                    onPress={() => {
                        setActiveTab("Family Overview")
                        router.push('/components/FamilyOverview')
                    }}
                >
                    <FontAwesome name="users" size={24} color={activeTab === "Family Overview" ? "#DE541E" : "#888"} />
                    <Text style={[styles.tabText, activeTab === "Family Overview" && styles.activeText]}>
                        Family Overview
                    </Text>
                </TouchableOpacity>

                {/* Achievements Tab */}
                <TouchableOpacity
                    style={[styles.tab, activeTab === "Achievements" && styles.activeTab]}
                    onPress={() => {
                        setActiveTab("Achievements")
                        router.push('/components/Achievements')
                    }}
                >
                    <FontAwesome name="trophy" size={24} color={activeTab === "Achievements" ? "#DE541E" : "#888"} />
                    <Text style={[styles.tabText, activeTab === "Achievements" && styles.activeText]}>
                        Achievements
                    </Text>
                </TouchableOpacity>
            </View>

            <View>
                <Text style={styles.titleText}> Earned <Text style={{ color: '#DE541E' }}>Badges</Text></Text>
                <TouchableOpacity style={styles.badgeContainer}>
                    <Image style={styles.badgeImage} source={require('@/assets/images/badge.png')} />
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Monthly Active User</Text>
                        <Text style={styles.subtitle}>The most engaging and active user of August</Text>
                    </View>

                </TouchableOpacity>
                <TouchableOpacity style={styles.badgeContainerPink}>
                    <Image style={styles.badgeImage} source={require('@/assets/images/badge.png')} />
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Family Engagement Champion</Text>
                        <Text style={styles.subtitle}>Participated in most of the family challenges.</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.badgeContainerBlue}>
                    <Image style={styles.badgeImage} source={require('@/assets/images/blue_badge.png')} />
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>10 Challenges Badge</Text>
                        <Text style={styles.subtitle}>Completed 10 challenges in a row</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <View style={{ marginTop: 40 }}>
                <Text style={{ marginHorizontal: 10, fontSize: 22, fontWeight: 'bold', color: '#DE541E' }}>Your <Text style={{ color: '#000' }}> Milestones</Text></Text>
                <MilestoneTracker />
            </View>
            <SafeAreaView style={{ flex: 1 }}>
                <HorizontalTracker />
            </SafeAreaView>
            <View style={{ marginTop: 40 }}>
                <Text style={styles.titleText}> Earned <Text style={{ color: '#DE541E' }}>Certifications</Text></Text>
                <TouchableOpacity style={styles.badgeContainer}>
                    <Image style={styles.badgeImage} source={require('@/assets/images/cert_br.png')} />
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Most Improved Family</Text>
                        <Text style={styles.subtitle}>Certification to the family that showed the best
                            growth progress</Text>
                    </View>

                </TouchableOpacity>
                <TouchableOpacity style={styles.badgeContainerPink}>
                    <Image style={styles.badgeImage} source={require('@/assets/images/cert_pink.png')} />
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Family Of The Month</Text>
                        <Text style={styles.subtitle}>Certification to the best performer family.</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.badgeContainerBlue}>
                    <Image style={styles.badgeImage} source={require('@/assets/images/cert_blue.png')} />
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>Certification Of Course Completion</Text>
                        <Text style={styles.subtitle}>Certification for completing the “Communication
                            Fundamentals Course.</Text>
                    </View>
                </TouchableOpacity>
            </View>
            <View>
                <Text style={styles.titleText}>Special <Text style={{ color: '#DE541E' }}>Achievements</Text></Text>
                <Text style={{ color: '#ccc', textAlign: 'center', fontSize: 14, fontWeight: 'bold', paddingHorizontal: 40 }}>You do not have any special achievements for the time being</Text>
                <Text style={{ textDecorationLine: 'underline', color: '#0800FF', textAlign: 'center', marginVertical: 10 }}>Obtain One</Text>
            </View>
            <View>
                <Text style={{ marginHorizontal: 10, fontSize: 22, fontWeight: 'bold', color: '#DE541E' }}>My <Text style={{ color: '#000' }}> Journal</Text></Text>
                <Text style={{ fontSize: 14, paddingHorizontal: 20, marginTop: 10 }}>View, edit and add new notes to your journal. Write important lessons you learnt and all that you want to remember.</Text>
                <Text style={{ textDecorationLine: 'underline', color: '#0800FF', textAlign: 'center', marginVertical: 15 }}>View my journal</Text>
            </View>
            <View style={styles.navBar}>
                <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/') }}>
                    <FontAwesome name="home" size={24} color="gray" />
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/tasks') }}>
                    <FontAwesome name="file-o" size={24} color="gray" />
                    <Text style={styles.navText}>Tasks</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/chat') }}>
                    <FontAwesome name="android" size={24} color="orange" />
                    <Text style={[styles.navText, { color: 'orange' }]}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/game') }}>
                    <FontAwesome name="gamepad" size={24} color="gray" />
                    <Text style={styles.navText}>Games</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => { router.push('/(tabs)/map') }}>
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
        backgroundColor: '#fff',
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
        marginHorizontal: 15,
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
    button: {
        backgroundColor: '#DE541E',
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
      },
      buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontFamily:'Nunito',
    
      },
    icon: {
        width: 40,
        height: 40,
        marginRight: 10,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#3D2B1F',

    },
    subtitle: {
        fontSize: 12,
        color: '#3D2B1F',
    },
    badgeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8C36B',
        padding: 20,
        height: 80,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 5,
        elevation: 2,
        marginVertical: 10,
        marginHorizontal: 5
    },
    badgeImage: {
        marginRight: 20
    },
    badgeContainerPink: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFD2BA',
        padding: 20,
        height: 80,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 5,
        elevation: 2,
        marginVertical: 10,
        marginHorizontal: 5
    },
    badgeContainerBlue: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E1E2F6',
        padding: 20,
        height: 80,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 5,
        elevation: 2,
        marginVertical: 10,
        marginHorizontal: 5
    },
    milestoneContainer: {
        alignItems: 'center',
        margin: 10,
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
        bottom: 0,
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
});

export default ProfilePage;
