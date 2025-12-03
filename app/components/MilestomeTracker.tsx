import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const milestones = [
    { title: 'First Week Completed', icon: require('@/assets/images/milestone.png'), isActive: true },
    { title: 'Second Week Completed', icon: require('@/assets/images/milestone.png'), isActive: true },
    { title: 'Third Week Completed', icon: require('@/assets/images/milestone_grey.png'), isActive: false },
    { title: 'Fourth Week Completed', icon: require('@/assets/images/milestone_grey.png'), isActive: false },
    { title: 'Month Completed', icon: require('@/assets/images/milestone_grey.png'), isActive: false },
];

const MilestoneTracker = () => {
    return (
        <View style={styles.container}>
            <View style={styles.rowTop}>
                <View style={styles.milestoneTop}>
                    <Image source={milestones[1].icon} style={styles.icon} />
                    <Text style={milestones[1].isActive ? styles.activeText : styles.inactiveText}>
                        {milestones[1].title}
                    </Text>
                </View>
                <View style={styles.milestoneTop}>
                    <Image source={milestones[3].icon} style={[styles.icon, styles.monthIcon]} />
                    <Text style={milestones[3].isActive ? styles.activeText : styles.inactiveText}>
                        {milestones[3].title}
                    </Text>
                </View>
               
            </View>

            <View style={styles.rowBottom}>
                <View style={styles.milestoneBottom}>
                    <Image source={milestones[0].icon} style={styles.icon} />
                    <Text style={milestones[0].isActive ? styles.activeText : styles.inactiveText}>
                        {milestones[0].title}
                    </Text>
                </View>
                <View style={styles.milestoneBottom}>
                    <Image source={milestones[2].icon} style={styles.icon} />
                    <Text style={milestones[2].isActive ? styles.activeText : styles.inactiveText}>
                        {milestones[2].title}
                    </Text>
                </View>
                <View style={styles.milestoneTop}>
                    <Image source={milestones[4].icon} style={styles.icon} />
                    <Text style={milestones[4].isActive ? styles.activeText : styles.inactiveText}>
                        {milestones[4].title}
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
    },
    rowTop: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        width: '100%',
        marginBottom: 30,
    },
    rowBottom: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        width: '100%',
    },
    milestoneTop: {
        alignItems: 'center',
    },
    milestoneBottom: {
        alignItems: 'center',
    },
    icon: {
        width: 35,
        height: 35,
        marginBottom: 5,
    },
    monthIcon: {
        marginBottom: 10, // Adjusts the Month Completed icon to lift it higher
    },
    activeText: {
        color: 'green',
        fontWeight: 'bold',
        fontSize: 10,
        textAlign: 'center',
    },
    inactiveText: {
        color: 'gray',
        fontWeight: 'bold',
        fontSize: 10,
        textAlign: 'center',
    },
});

export default MilestoneTracker;
