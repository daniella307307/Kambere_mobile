import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';

const LeaderboardScreen = () => {
  const topThree = [
    { id: 1, name: 'Ntwali Bryan', avatar: 'https://via.placeholder.com/100', rank: 1 },
    { id: 2, name: 'Mukarusine Anitha', avatar: 'https://via.placeholder.com/100', rank: 2 },
    { id: 3, name: 'Ange Melanie', avatar: 'https://via.placeholder.com/100', rank: 3 },
  ];

  const others = [
    { id: 4, name: 'Mukarusine Anitha', points: '2.5k Gold', avatar: 'https://via.placeholder.com/100' },
    { id: 5, name: 'Ange Melanie', points: '2.5k Gold', avatar: 'https://via.placeholder.com/100' },
  ];

  const renderPlayer = ({ item }) => (
    <View style={styles.playerRow}>
      <Image source={{ uri: item.avatar }} style={styles.playerAvatar} />
      <Text style={styles.playerName}>{item.name}</Text>
      <Text style={styles.playerPoints}>{item.points}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <FontAwesome name='chevron-left' size={20} color={'#000'}/>
        </TouchableOpacity>
        <Text style={styles.title}>Leaderboard</Text>
      </View>

      {/* Overall Rankings */}
      <View style={styles.rankings}>
        <Text style={styles.rankingsTitle}>Overall Game Rankings</Text>
        <Text style={styles.rankingsSubtitle}>Play games daily and stand a chance to win rewards!</Text>
        <Image source={require('@/assets/images/trophy.png')} style={styles.trophy} />
      </View>

      {/* Leaderboard Reset Timer */}
      <View style={styles.timer}>
        <Text style={styles.timerTitle}>Leaderboard</Text>
        <Text style={styles.timerSubtitle}>The leaderboard will be reset in:</Text>
        <Text style={styles.timerClock}>00 : 30 : 00</Text>
      </View>

      {/* Top 3 Players */}
      <View style={styles.topThree}>
        {topThree.map((player) => (
          <View key={player.id} style={styles.topPlayer}>
            <Image source={{ uri: player.avatar }} style={styles.topPlayerAvatar} />
            <Text style={styles.topPlayerName}>{player.name}</Text>
            {player.rank === 1 && <Text style={styles.crown}>👑</Text>}
          </View>
        ))}
      </View>

      {/* Other Players */}
      <FlatList
        data={others}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderPlayer}
        contentContainerStyle={styles.otherPlayers}
      />

      {/* Navigation Tabs */}
      {/* <View style={styles.navigation}>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/components/Dashboard')}}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/tasks')}}>
          <Text style={styles.navIcon}>📋</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/chat')}}>
          <Text style={styles.navIcon}>🤖</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/game')}}>
          <Text style={styles.navIcon}>🎮</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={()=>{router.push('/(tabs)/map')}}>
          <FontAwesome name='map' color={'grey'} style={{marginTop:10}} size={20}/>
        </TouchableOpacity>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'flex-start',
    marginHorizontal:20,
    paddingVertical: 10,
    marginTop:20
  },
  backButton: { fontSize: 20, fontWeight: 'light' },
  title: { fontSize: 18, fontFamily:"Agbalumo"},
  rankings: {
    alignItems: 'center',
    marginVertical: 20,
  },
  rankingsTitle: { fontSize: 20, fontWeight: 'bold', color: 'orange' },
  rankingsSubtitle: { textAlign: 'center', color: '#555' },
  trophy: { width: '100%', height: 100, marginVertical: 10 },
  timer: { alignItems: 'center', marginVertical: 10 },
  timerTitle: { fontSize: 18, fontWeight: 'bold' },
  timerSubtitle: { color: '#555' },
  timerClock: { fontSize: 24, fontWeight: 'bold', color: 'black' },
  topThree: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  topPlayer: { alignItems: 'center' },
  topPlayerAvatar: { width: 70, height: 70, borderRadius: 35,backgroundColor:'orange' },
  topPlayerName: { marginTop: 5, textAlign: 'center', fontSize: 12 },
  crown: { fontSize: 16, color: 'gold' },
  otherPlayers: { paddingHorizontal: 15 },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  playerAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10, backgroundColor:'yellow' },
  playerName: { flex: 1 },
  playerPoints: { color: 'gold' },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingVertical: 10,
  },
  navItem: { alignItems: 'center' },
  navIcon: { fontSize: 25 },
  
});

export default LeaderboardScreen;
