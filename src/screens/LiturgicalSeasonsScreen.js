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
import { liturgicalSeasons } from '../data/liturgicalData';

const LiturgicalSeasonsScreen = ({ navigation }) => {
  const handleSeasonPress = (season) => {
    navigation.navigate('MassMoments', { season });
  };

  const renderSeasonItem = ({ item: season }) => (
    <TouchableOpacity
      style={[styles.seasonCard, { borderLeftColor: season.color }]}
      onPress={() => handleSeasonPress(season)}
    >
      <View style={styles.seasonContent}>
        <View style={styles.seasonHeader}>
          <View style={[styles.iconContainer, { backgroundColor: season.color + '20' }]}>
            <Ionicons name={season.icon} size={32} color={season.color} />
          </View>
          <View style={styles.seasonInfo}>
            <Text style={styles.seasonTitle}>{season.name}</Text>
            <Text style={styles.seasonDescription}>{season.description}</Text>
          </View>
        </View>
        
        <View style={styles.seasonFooter}>
          <Text style={styles.exploreText}>Explorar músicas</Text>
          <Ionicons name="chevron-forward" size={20} color={season.color} />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tempos Litúrgicos</Text>
        <Text style={styles.headerSubtitle}>
          Selecione um tempo litúrgico para explorar as músicas apropriadas
        </Text>
      </View>

      <FlatList
        data={liturgicalSeasons || []}
        renderItem={renderSeasonItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.infoCard}>
        <Ionicons name="information-circle" size={20} color="#3498DB" />
        <Text style={styles.infoText}>
          Cada tempo litúrgico possui músicas específicas para os diferentes momentos da Santa Missa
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
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 24,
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
  seasonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  seasonContent: {
    padding: 20,
  },
  seasonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  seasonInfo: {
    flex: 1,
  },
  seasonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  seasonDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  seasonFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  exploreText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    margin: 20,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3498DB',
  },
  infoText: {
    fontSize: 12,
    color: '#1976D2',
    marginLeft: 10,
    flex: 1,
    lineHeight: 16,
  },
});

export default LiturgicalSeasonsScreen;