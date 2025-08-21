import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MASS_MOMENTS, getSongsBySeasonAndMoment } from '../data/liturgicalData';

const MassMomentsScreen = ({ navigation, route }) => {
  const { season } = route.params;

  const handleMomentPress = (moment) => {
    const songs = getSongsBySeasonAndMoment(season.id, moment.id);
    navigation.navigate('SongList', { 
      season, 
      moment, 
      songs 
    });
  };

  const getMomentIcon = (momentId) => {
    const icons = {
      entrance: 'enter-outline',
      penitential_act: 'heart-outline',
      gloria: 'star-outline',
      gospel_acclamation: 'book-outline',
      offertory: 'gift-outline',
      sanctus: 'flame-outline',
      communion: 'wine-outline',
      final: 'exit-outline'
    };
    return icons[momentId] || 'musical-note-outline';
  };

  const renderMomentItem = ({ item: moment }) => {
    const songsCount = getSongsBySeasonAndMoment(season.id, moment.id).length;
    
    return (
      <TouchableOpacity
        style={styles.momentCard}
        onPress={() => handleMomentPress(moment)}
      >
        <View style={styles.momentContent}>
          <View style={styles.momentHeader}>
            <View style={[styles.iconContainer, { backgroundColor: season.color + '20' }]}>
              <Ionicons 
                name={getMomentIcon(moment.id)} 
                size={24} 
                color={season.color} 
              />
            </View>
            <View style={styles.momentInfo}>
              <Text style={styles.momentTitle}>{moment.name}</Text>
              <Text style={styles.momentDescription}>{moment.description}</Text>
              <Text style={styles.songsCount}>
                {songsCount} {songsCount === 1 ? 'música' : 'músicas'} disponível{songsCount === 1 ? '' : 'is'}
              </Text>
            </View>
          </View>
          
          <View style={styles.momentFooter}>
            <Text style={styles.orderText}>#{moment.order}</Text>
            <Ionicons name="chevron-forward" size={20} color={season.color} />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const sortedMoments = Object.values(MASS_MOMENTS).sort((a, b) => a.order - b.order);

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, { borderBottomColor: season.color }]}>
        <View style={styles.seasonInfo}>
          <Ionicons name={season.icon} size={24} color={season.color} />
          <Text style={[styles.seasonName, { color: season.color }]}>{season.name}</Text>
        </View>
        <Text style={styles.headerTitle}>Momentos da Santa Missa</Text>
        <Text style={styles.headerSubtitle}>
          Selecione um momento da celebração para ver as músicas apropriadas
        </Text>
      </View>

      <FlatList
        data={sortedMoments}
        renderItem={renderMomentItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.infoCard}>
        <Ionicons name="information-circle" size={16} color="#8B4513" />
        <Text style={styles.infoText}>
          Os momentos estão organizados na ordem tradicional da Santa Missa
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 10,
    borderBottomWidth: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  seasonInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  seasonName: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  momentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  momentContent: {
    padding: 16,
  },
  momentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  momentInfo: {
    flex: 1,
  },
  momentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  momentDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 16,
    marginBottom: 4,
  },
  songsCount: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  momentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  orderText: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#FFF8E1',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    margin: 20,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#8B4513',
  },
  infoText: {
    fontSize: 11,
    color: '#8B4513',
    marginLeft: 8,
    flex: 1,
    lineHeight: 14,
  },
});

export default MassMomentsScreen;