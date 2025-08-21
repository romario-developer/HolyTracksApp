import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SongListScreen = ({ navigation, route }) => {
  const { season, moment, songs } = route.params;
  const [searchText, setSearchText] = useState('');
  const [filteredSongs, setFilteredSongs] = useState(songs);

  const handleSearch = (text) => {
    setSearchText(text);
    if (text === '') {
      setFilteredSongs(songs);
    } else {
      const filtered = songs.filter(song => 
        song.title.toLowerCase().includes(text.toLowerCase()) ||
        song.artist.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredSongs(filtered);
    }
  };

  const handleSongPress = (song) => {
    navigation.navigate('Player', { song, season, moment });
  };

  const formatDuration = (duration) => {
    return duration;
  };

  const renderSongItem = ({ item: song }) => (
    <TouchableOpacity
      style={styles.songCard}
      onPress={() => handleSongPress(song)}
    >
      <View style={styles.songContent}>
        <View style={styles.songHeader}>
          <View style={[styles.playIconContainer, { backgroundColor: season.color + '20' }]}>
            <Ionicons name="play" size={20} color={season.color} />
          </View>
          <View style={styles.songInfo}>
            <Text style={styles.songTitle} numberOfLines={2}>{song.title}</Text>
            <Text style={styles.songArtist}>{song.artist}</Text>
            <View style={styles.songMeta}>
              <Ionicons name="time-outline" size={12} color="#999" />
              <Text style={styles.duration}>{formatDuration(song.duration)}</Text>
              <Ionicons name="musical-notes-outline" size={12} color="#999" style={{ marginLeft: 10 }} />
              <Text style={styles.tracksCount}>{song.tracks.length} faixas</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.songFooter}>
          <View style={styles.tracksList}>
            {song.tracks && Array.isArray(song.tracks) && song.tracks.slice(0, 3).map((track, index) => (
              <View key={index} style={styles.trackTag}>
                <Text style={styles.trackName}>{track.name}</Text>
              </View>
            ))}
            {song.tracks && song.tracks.length > 3 && (
              <View style={styles.trackTag}>
                <Text style={styles.trackName}>+{song.tracks.length - 3}</Text>
              </View>
            )}
          </View>
          <Ionicons name="chevron-forward" size={16} color="#999" />
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="musical-notes-outline" size={64} color="#CCC" />
      <Text style={styles.emptyTitle}>Nenhuma música encontrada</Text>
      <Text style={styles.emptySubtitle}>
        {searchText ? 
          'Tente ajustar sua busca ou explore outros momentos da missa' :
          'Não há músicas disponíveis para este momento no tempo litúrgico selecionado'
        }
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, { borderBottomColor: season.color }]}>
        <View style={styles.breadcrumb}>
          <Text style={[styles.seasonName, { color: season.color }]}>{season.name}</Text>
          <Ionicons name="chevron-forward" size={16} color="#999" />
          <Text style={styles.momentName}>{moment.name}</Text>
        </View>
        <Text style={styles.headerTitle}>Músicas Disponíveis</Text>
        
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por título ou artista..."
            value={searchText}
            onChangeText={handleSearch}
            placeholderTextColor="#999"
          />
          {searchText !== '' && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {filteredSongs.length > 0 ? (
        <FlatList
          data={filteredSongs}
          renderItem={renderSongItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        renderEmptyState()
      )}

      {songs.length > 0 && (
        <View style={styles.statsCard}>
          <Text style={styles.statsText}>
            {filteredSongs.length} de {songs.length} música{songs.length === 1 ? '' : 's'}
            {searchText && ` encontrada${filteredSongs.length === 1 ? '' : 's'}`}
          </Text>
        </View>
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
    paddingTop: 10,
    borderBottomWidth: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  seasonName: {
    fontSize: 14,
    fontWeight: '600',
  },
  momentName: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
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
  songFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  tracksList: {
    flexDirection: 'row',
    flex: 1,
    flexWrap: 'wrap',
  },
  trackTag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 4,
  },
  trackName: {
    fontSize: 10,
    color: '#666',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 18,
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
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    margin: 20,
    borderRadius: 6,
    alignItems: 'center',
  },
  statsText: {
    fontSize: 12,
    color: '#666',
  },
});

export default SongListScreen;