import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { liturgicalData, liturgicalSeasons, MASS_MOMENTS } from '../data/liturgicalData';

const FavoritesScreen = ({ navigation }) => {
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      // Simular carregamento de favoritos (em um app real, viria do AsyncStorage ou banco de dados)
      setTimeout(() => {
        // Coletar algumas músicas como exemplo de favoritos
        const allSongs = [];
        if (liturgicalData && typeof liturgicalData === 'object') {
          Object.values(liturgicalData).forEach(category => {
            if (category && category.songs && Array.isArray(category.songs)) {
              allSongs.push(...category.songs);
            }
          });
        }
        
        const sampleFavorites = allSongs.slice(0, 2).map(song => ({
          ...song,
          addedAt: new Date().toISOString()
        }));
        setFavorites(sampleFavorites);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
      setIsLoading(false);
    }
  };

  const removeFavorite = (songId) => {
    Alert.alert(
      'Remover dos Favoritos',
      'Deseja remover esta música dos seus favoritos?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => {
            setFavorites(prev => prev.filter(song => song.id !== songId));
          },
        },
      ]
    );
  };

  const handleSongPress = (song) => {
    const season = liturgicalSeasons?.find(s => s.id === song.liturgicalSeason);
    const moment = MASS_MOMENTS ? Object.values(MASS_MOMENTS).find(m => m.id === song.massMoment) : null;
    
    navigation.navigate('Player', { song, season, moment });
  };

  const getSongContext = (song) => {
    const season = liturgicalSeasons?.find(s => s.id === song.liturgicalSeason) || { name: 'Tempo Comum', color: '#059669', icon: 'calendar-outline' };
    const moment = MASS_MOMENTS ? Object.values(MASS_MOMENTS).find(m => m.id === song.massMoment) : null || { name: 'Entrada' };
    return { season, moment };
  };

  const renderFavoriteItem = ({ item: song }) => {
    const { season, moment } = getSongContext(song);
    
    return (
      <TouchableOpacity
        style={styles.songCard}
        onPress={() => handleSongPress(song)}
      >
        <View style={styles.songContent}>
          <View style={styles.songHeader}>
            <View style={[styles.playIconContainer, { backgroundColor: (season?.color || '#059669') + '20' }]}>
              <Ionicons name="play" size={20} color={season?.color || '#059669'} />
            </View>
            <View style={styles.songInfo}>
              <Text style={styles.songTitle} numberOfLines={2}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
              <View style={styles.contextContainer}>
                <View style={styles.contextTag}>
                  <Ionicons name={season?.icon || 'musical-notes'} size={12} color={season?.color || '#059669'} />
                  <Text style={[styles.contextText, { color: season?.color || '#059669' }]}>{season?.name || 'Música'}</Text>
                </View>
                <Text style={styles.contextSeparator}>•</Text>
                <Text style={styles.momentText}>{moment?.name || 'Geral'}</Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.removeButton}
              onPress={() => removeFavorite(song.id)}
            >
              <Ionicons name="heart" size={20} color="#E74C3C" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.songFooter}>
            <View style={styles.songMeta}>
              <Ionicons name="time-outline" size={12} color="#999" />
              <Text style={styles.duration}>{song.duration}</Text>
              <Ionicons name="musical-notes-outline" size={12} color="#999" style={{ marginLeft: 10 }} />
              <Text style={styles.tracksCount}>{song.tracks.length} faixas</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#999" />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="heart-outline" size={64} color="#CCC" />
      <Text style={styles.emptyTitle}>Nenhuma música favorita</Text>
      <Text style={styles.emptySubtitle}>
        Adicione músicas aos seus favoritos tocando no ícone de coração durante a reprodução
      </Text>
      <TouchableOpacity 
        style={styles.exploreButton}
        onPress={() => navigation.navigate('Biblioteca')}
      >
        <Text style={styles.exploreButtonText}>Explorar Biblioteca</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        <Ionicons name="heart" size={24} color="#E74C3C" />
        <Text style={styles.headerTitle}>Minhas Favoritas</Text>
      </View>
      {favorites.length > 0 && (
        <Text style={styles.headerSubtitle}>
          {favorites.length} música{favorites.length === 1 ? '' : 's'} salva{favorites.length === 1 ? '' : 's'}
        </Text>
      )}
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Ionicons name="musical-notes" size={48} color="#CCC" />
          <Text style={styles.loadingText}>Carregando favoritos...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      
      {favorites.length > 0 ? (
        <FlatList
          data={favorites}
          renderItem={renderFavoriteItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        renderEmptyState()
      )}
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
    paddingTop: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  songCard: {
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
  songContent: {
    padding: 16,
  },
  songHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  playIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  contextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contextTag: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contextText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  contextSeparator: {
    fontSize: 12,
    color: '#999',
    marginHorizontal: 6,
  },
  momentText: {
    fontSize: 12,
    color: '#666',
  },
  removeButton: {
    padding: 8,
  },
  songFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  songMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duration: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  tracksCount: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#999',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  exploreButton: {
    backgroundColor: '#8B4513',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
  },
});

export default FavoritesScreen;