import React from "react";
import { View, Text, StyleSheet } from "react-native";

const HorizontalTracker = () => {
    const progress = 45;
    return (
        <View>

            <Text style={styles.percentageText}>{`${progress}% Completed`}</Text>
            <View style={styles.container}>
                <Text style={styles.labelText}>0%</Text>
                <View style={styles.trackerContainer}>
                    <View style={[styles.progressBar, { width: `${progress}%` }]} />

                </View>
                <Text style={styles.labelText}>100%</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal:10,
        width: "100%",
    },
    labelText: {
        fontSize: 18,
        fontWeight: "500",
        color: "#000",
    },
    percentageText: {
        fontSize: 12,
        fontWeight: "bold",
        color: "gray",
        marginLeft: 10,
        textAlign: "center",
        marginTop:20
    },
    trackerContainer: {
        flex: 1,
        height: 5,
        backgroundColor: "#e6e6e6",
        borderRadius: 20,
        overflow: "hidden",
        marginHorizontal: 5,
    },
    progressBar: {
        height: "100%",
        backgroundColor: "#F5A623",
        borderRadius: 20,
    },
});

export default HorizontalTracker;