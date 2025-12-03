import React from 'react';
import { StyleSheet, View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';

const ResourceFinder = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBack}>
          <FontAwesome name="chevron-left" size={18} color="black" />
          <Text style={styles.headerTitle}>Resource finder</Text>
        </TouchableOpacity>
      </View>


      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <FontAwesome name="search" size={18} color="#ccc" />
        <TextInput style={styles.searchBar} placeholder="Find any basic need" />
      </View>

      {/* Map Section */}
      <ScrollView style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: -1.670270,
            longitude: 29.603730,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{ latitude: -1.670270, longitude: 29.603730 }}
            title="Rwanda Coding Academy"
            description="Nyabihu District, Rwanda"
          />
        </MapView>

        {/* Icons Row */}
        <View style={styles.iconRow}>
          <Text style={styles.icon}>🔑</Text>
          <Text style={styles.icon}>➕</Text>
          <Text style={styles.icon}>🏠</Text>
          <Text style={styles.icon}>✏️</Text>
        </View>
      </ScrollView>

      {/* Recent Searches */}
      <ScrollView style={styles.recentSearches}>
        <Text style={styles.sectionTitle}>Recent Searches</Text>

        {/* Updated Card Design */}
        <TouchableOpacity style={[styles.listItem, styles.healthcare]}>
          <View style={styles.iconContainer}>
            <Text style={styles.cardIcon}>➕</Text>
          </View>
          <View>
            <Text style={styles.listItemText}>Healthcare services</Text>
            <Text style={styles.listItemDate}>Date: Sat 09/11/2024</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, styles.jobs]}>
          <View style={styles.iconContainer}>
            <Text style={styles.cardIcon}>📁</Text>
          </View>
          <View>
            <Text style={styles.listItemText}>Available job opportunities</Text>
            <Text style={styles.listItemDate}>Date: Mon 01/11/2024</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, styles.police]}>
          <View style={styles.iconContainer}>
            <Text style={styles.cardIcon}>🚓</Text>
          </View>
          <View>
            <Text style={styles.listItemText}>Police services</Text>
            <Text style={styles.listItemDate}>Date: Wed 04/11/2024</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, styles.isange]}>
          <View style={styles.iconContainer}>
            <Text style={styles.cardIcon}>🧑‍⚕️</Text>
          </View>
          <View>
            <Text style={styles.listItemText}>Isange One Stop Center</Text>
            <Text style={styles.listItemDate}>Date: Sun 29/10/2024</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, styles.schools]}>
          <View style={styles.iconContainer}>
            <Text style={styles.cardIcon}>🏫</Text>
          </View>
          <View>
            <Text style={styles.listItemText}>Primary Schools</Text>
            <Text style={styles.listItemDate}>Date: Sat 28/10/2024</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  headerBack: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    marginLeft: 10,
    fontFamily: "Agbalumo",
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 8
  },
  searchBar: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
    fontFamily: "Nunito",
  },
  mapContainer: {
    backgroundColor: '#f8ffe5',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  map: {
    height: 400,
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 8,

  },
  icon: {
    fontSize: 16,
  },
  recentSearches: {
    flex: 1,
    paddingHorizontal: 16,
    marginVertical: 20
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8ffe5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 120,
    elevation: 3,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#d8f6c1',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardIcon: {
    fontSize: 32,
    color: '#4CAF50',
  },
  listItemText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  listItemDate: {
    fontSize: 16,
    color: '#555',
    marginTop: 4,
    fontFamily: "Nunito",
  },
  healthcare: {
    backgroundColor: '#e5ffe5',
  },
  jobs: {
    backgroundColor: '#e5e5ff',
  },
  police: {
    backgroundColor: '#ffe5e5',
  },
  isange: {
    backgroundColor: '#e5e5ff',
  },
  schools: {
    backgroundColor: '#fff5e5',
  },
});

export default ResourceFinder;
