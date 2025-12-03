import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,SafeAreaView
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

export default function ChallengeCard() {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    function calculateTimeLeft() {
        const dueDate = new Date("2025-10-11T23:59:59"); // Replace with the actual due date
        const now = new Date();
        const difference = dueDate.getTime() - now.getTime();

        const timeLeft = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };

        return timeLeft;
    }

    return (
       <SafeAreaView>
         <View style={styles.card}>
            {/* Header Section */}
            <View style={styles.header}>
                <Text style={styles.title}>MIGEPROF's Big Challenge</Text>
                <TouchableOpacity style={styles.closeButton}>
                    <FontAwesome name="close" size={20} color="#000" />
                </TouchableOpacity>
            </View>

            {/* Game Details */}
            <Text style={styles.gameTitle}>The True Or False Game</Text>
            <Text style={styles.description}>
                For this game, you will be given different case scenarios and choose
                among the available options about what you would do about it.
            </Text>

            <Text style={styles.subheading}>Participation</Text>
            <Text style={styles.description}>
                All the family members must participate, make sure that each person's
                contribution is recognized.
            </Text>

            {/* Due Date & Countdown */}
            <View style={styles.dueDateContainer}>
                <Text style={styles.dueDate}>
                    <Text style={styles.boldText}>Due Date:</Text> Sunday 10/11/2024{" "}
                    <Text style={styles.boldText}>Time:</Text> 11:59 PM
                </Text>
                <Text style={styles.countdownTitle}>Count Down 🎉</Text>
                <View style={styles.countdown}>
                    <View style={styles.timeBox}>
                        <Text style={styles.timeValue}>{timeLeft.days}</Text>
                        <Text style={styles.timeLabel}>Days</Text>
                    </View>
                    <View style={styles.timeBox}>
                        <Text style={styles.timeValue}>{timeLeft.hours}</Text>
                        <Text style={styles.timeLabel}>Hours</Text>
                    </View>
                    <View style={styles.timeBox}>
                        <Text style={styles.timeValue}>{timeLeft.minutes}</Text>
                        <Text style={styles.timeLabel}>Minutes</Text>
                    </View>
                    <View style={styles.timeBox}>
                        <Text style={styles.timeValue}>{timeLeft.seconds}</Text>
                        <Text style={styles.timeLabel}>Seconds</Text>
                    </View>
                </View>
            </View>

            {/* Set Reminder Button */}
            <TouchableOpacity style={styles.reminderButton}>
                <FontAwesome name="bell" size={18} color="#FFF" />
                <Text style={styles.reminderButtonText}>Set A Reminder</Text>
            </TouchableOpacity>

            {/* Leaderboard */}
            
        </View>
        <View style={{paddingHorizontal:22}}>
        <Text style={{ fontSize: 24,marginVertical: 20, fontFamily:"Agbalumo",}}>My <Text style={styles.leaderboardTitle}>Leaderboard</Text></Text>
            <Text style={{color: "#5F5F5F", fontFamily:"Nunito",}}>
                The Leaderboard section showcases a ranked list of family members based on their participation and contributions to various activities and challenges within the app
            </Text>
            <TouchableOpacity onPress={()=>{ router.push('/components/LeaderBoard')}}>
                <Text style={styles.viewLeaderboard}>View leaderboard</Text>
            </TouchableOpacity>
        </View>
       </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#F9FFE7",
        borderRadius: 20,
        padding: 20,
        marginHorizontal: 20,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,

    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#000",
    },
    closeButton: {
        backgroundColor: "#FFF",
        padding: 6,
        borderRadius: 20,
    },
    gameTitle: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 10,
        color: "#000",
    },
    description: {
        fontSize: 14,
        color: "#5F5F5F",
        marginTop: 10,
        lineHeight: 20,
        fontFamily:"Nunito",
    },
    subheading: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 20,
        color: "#000",
    },
    dueDateContainer: {
        marginTop: 20,
    },
    dueDate: {
        fontSize: 14,
        color: "#000",
        fontFamily:"Nunito",
    },
    boldText: {
        fontWeight: "bold",
    },
    countdownTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 20,
        color: "#000",
    },
    countdown: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
        alignItems: "center",
    },
    timeBox: {
        paddingVertical: 10,
        alignItems: "center",
        justifyContent: "center",
        width: width * 0.2,
    },
    timeValue: {
        fontSize: 32,
        fontWeight: "bold",
        textAlign:'center',
        color: "#000",
    },
    timeLabel: {
        fontSize: 14,
        color: "#000", fontFamily:"Nunito",textAlign: "center",
    },
    reminderButton: {
        flexDirection: "row",
        backgroundColor: "#F57A1C",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 15,
        marginTop: 20,
    },
    reminderButtonText: {
        fontSize: 16,
        color: "#FFF",
        marginLeft: 8,
        fontFamily:"Nunito",
    },
    leaderboardTitle: {
        fontSize: 24,
        fontFamily:"Agbalumo", 
        color: "#F57A1C",
    },
    viewLeaderboard: {
        fontSize: 14,
        color: "blue",
        marginTop: 10,
        textAlign: 'center',
        fontFamily:"Nunito",
        marginBottom:30,
    },
});
