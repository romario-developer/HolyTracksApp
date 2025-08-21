import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import playlistManager from '../utils/PlaylistManager';

const PlaylistDetailScreen = ({ route, navigation }) => {
  const { playlist: initialPlaylist } = route.params;
  const [playlist, setPlaylist] = useState(initialPlaylist);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Atualizar o título da tela
    navigation.setOptions({
      title: playlist.name,
      headerRight: () => (
        <TouchableOpacity
          style={styles.headerButton}
          onPress={handleEditPlaylist}
        >
          <Ionicons name="create-outline" size={24} color="#fff" />
        </TouchableOpacity>
      ),
    });
  }, [playlist.name]);

  const handleEditPlaylist = () => {
    Alert.alert(
      'Editar Playlist',
      'Funcionalidade de edição será implementada em breve.',
      [{ text: 'OK' }]
    );
  };

  const handleRemoveSong = async (songId) => {
    Alert.alert(
      'Remover Música',
      'Tem certeza que deseja remover esta música da playlist?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await playlistManager.removeSongFromPlaylist(playlist.id, songId);
              const updatedPlaylist = await playlistManager.getPlaylist(playlist.id);
              setPlaylist(updatedPlaylist);
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível remover a música.');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const handlePlaySong = (song) => {
    navigation.navigate('Player', { song });
  };

  const handlePlayAll = () => {
    if (playlist.songs.length > 0) {
      navigation.navigate('Player', { song: playlist.songs[0] });
    }
  };

  const renderSongItem = ({ item: song, index }) => (
    <TouchableOpacity
      style={styles.songItem}
      onPress={() => handlePlaySong(song)}
    >
      <View style={styles.songIndex}>
        <Text style={styles.indexText}>{index + 1}</Text>
      </View>
      <View style={styles.songInfo}>
        <Text style={styles.songTitle} numberOfLines={1}>
          {song.title}
        </Text>
        <Text style={styles.songArtist} numberOfLines={1}>
          {song.artist}
        </Text>
      </View>
      <View style={styles.songActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleRemoveSong(song.id)}
        >
          <Ionicons name="remove-circle-outline" size={24} color="#ff4444" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="musical-notes-outline" size={64} color="#ccc" />
      <Text style={styles.emptyText}>Playlist vazia</Text>
      <Text style={styles.emptySubtext}>
        Adicione músicas à sua playlist para começar a ouvir
      </Text>
      <TouchableOpacity
        style={styles.addSongsButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.addSongsButtonText}>Adicionar Músicas</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header da Playlist */}
      <View style={styles.playlistHeader}>
        <View style={[styles.playlistCover, { backgroundColor: playlist.coverColor }]}>
          <Ionicons name="musical-notes" size={32} color="#fff" />
        </View>
        <View style={styles.playlistInfo}>
          <Text style={styles.playlistName}>{playlist.name}</Text>
          {playlist.description ? (
            <Text style={styles.playlistDescription}>{playlist.description}</Text>
          ) : null}
          <Text style={styles.playlistStats}>
            {playlist.songs.length} música{playlist.songs.length !== 1 ? 's' : ''}
          </Text>
        </View>
      </View>

      {/* Controles de Reprodução */}
      {playlist.songs.length > 0 && (
        <View style={styles.playControls}>
          <TouchableOpacity style={styles.playAllButton} onPress={handlePlayAll}>
            <Ionicons name="play" size={20} color="#fff" />
            <Text style={styles.playAllText}>Reproduzir Tudo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shuffleButton}>
            <Ionicons name="shuffle" size={20} color="#8B5CF6" />
          </TouchableOpacity>
        </View>
      )}

      {/* Lista de Músicas */}
      {playlist.songs.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={playlist.songs}
          renderItem={renderSongItem}
          keyExtractor={(item) => item.id}
          style={styles.songsList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  headerButton: {
    padding: 8,
  },
  playlistHeader: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  playlistCover: {
    width: 80,
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  playlistInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  playlistName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  playlistDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  playlistStats: {
    fontSize: 12,
    color: '#999',
  },
  playControls: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  playAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginRight: 12,
  },
  playAllText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  shuffleButton: {
    padding: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#8B5CF6',
  },
  songsList: {
    flex: 1,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  songIndex: {
    width: 30,
    alignItems: 'center',
    marginRight: 12,
  },
  indexText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  songArtist: {
    fontSize: 14,
    color: '#666',
  },
  songActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 16,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 22,
  },
  addSongsButton: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 24,
  },
  addSongsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PlaylistDetailScreen;