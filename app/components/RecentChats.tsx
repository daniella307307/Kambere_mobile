import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    FlatList,
    Pressable,
    Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RecentChatsProps = {
    navigation: NativeStackNavigationProp<any>;
};

export default function RecentChats({ navigation }: RecentChatsProps) {
    const router = useRouter();
    const [expandedId, setExpandedId] = useState<string | null>(null); // Tracks the expanded question ID

    const questions = [
        {
            id: '01',
            question: 'How can I ensure proper communication in my family?',
            answer:
                'Ensuring proper communication within a family requires a combination of empathy, active listening, and intentional interaction.',
        },
        {
            id: '02',
            question: 'What can I do to protect myself and my family from family conflicts?',
            answer: 'Set healthy boundaries, practice active communication, and seek mediation when necessary.',
        },
        {
            id: '04',
            question: 'What is the percentage of Rwandan families who have divorced?',
            answer: 'The divorce rate in Rwanda varies depending on the source but is estimated to be around 30%.',
        },
        {
            id: '05',
            question: 'What can I do to protect myself and my family from family conflicts?',
            answer: 'Set healthy boundaries, practice active communication, and seek mediation when necessary.',
        },
        {
            id: '06',
            question: 'What can I do to protect myself and my family from family conflicts?',
            answer: 'Set healthy boundaries, practice active communication, and seek mediation when necessary.',
        },
        {
            id: '07',
            question: 'What is the percentage of Rwandan families who have divorced?',
            answer: 'The divorce rate in Rwanda varies depending on the source but is estimated to be around 30%.',
        },
    ];

    const handlePress = (id: string | null) => {
        setExpandedId((prevId) => (prevId === id ? null : id));
    };

    type Question = {
        id: string;
        question: string;
        answer: string;
    };

    const renderItem = ({ item }: { item: Question }) => (
        <View style={styles.card}>
            {/* ID */}
            <Text style={styles.questionId}>{item.id}</Text>

            {/* Question */}
            <TouchableOpacity
                onPress={() => handlePress(item.id)}
                style={styles.questionContent}
            >
                {/* Question Text */}
                <Text style={styles.questionText}>{item.question}</Text>

                {/* Toggle Icon */}
                <FontAwesome
                    name={expandedId === item.id ? 'close' : 'plus'}
                    size={10}
                    color={expandedId === item.id ? 'white' : 'black'}
                    style={[
                        styles.iconStyle,
                        { backgroundColor: expandedId === item.id ? '#000' : '#ccc' },
                    ]}
                />
            </TouchableOpacity>


            {/* Answer */}
            {expandedId === item.id && item.answer && (
                <Text style={styles.answerText}>{item.answer}</Text>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
                    onPress={() => navigation.goBack()}
                >
                    <FontAwesome name="chevron-left" size={18} color="black" />
                    <Text style={styles.headerTitle}>Chatbot</Text>
                </TouchableOpacity>
            </View>

            {/* Icon Section */}
            <Pressable style={styles.iconSection} onPress={() => router.push('/components/RecentChats')}>
                <Image source={require('@/assets/images/AI.png')} style={styles.bulbIcon} />
                <Text style={styles.linkText}>Tap icon to view recent chats</Text>
            </Pressable>

            {/* Questions List */}
            <FlatList
                data={questions}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
            />

            {/* Navigation Bar */}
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
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
        marginTop: 30,
    },
    headerTitle: {
        fontSize: 18,
        marginLeft: 10,
    },
    iconSection: {
        alignItems: 'center',
    },
    bulbIcon: {
        marginVertical: 28,
        width: 40,
        height: 40,
        resizeMode: 'cover',
    },
    linkText: {
        color: 'blue',
        textDecorationLine: 'underline',
        fontSize: 12,
    },
    list: {
        paddingHorizontal: 32,
    },
    card: {
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
        marginBottom: 16,
        marginTop: 16,
    },
    questionId: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#B7B7B7',
        marginBottom: 8,
    },
    questionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    questionText: {
        fontSize: 14,
        fontWeight: 'bold',
        flex: 1, 
    },
    iconStyle: {
        borderRadius: 30,
        height: 30,
        width: 30,
        padding: 10
    },
    answerText: {
        marginTop: 8,
        fontSize: 14,
        color: 'gray',
    },
    navBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        backgroundColor: '#F8FFF0',
    },
    navItem: {
        alignItems: 'center',
    },
    navText: {
        marginTop: 4,
        fontSize: 12,
        color: 'gray',
    },
});
