import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Modal,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import downloadManager from '../utils/DownloadManager';
import { liturgicalData } from '../data/liturgicalData';

const { width } = Dimensions.get('window');

const DownloadsScreen = ({ navigation }) => {
  const [downloadedSongs, setDownloadedSongs] = useState([]);
  const [availableSongs, setAvailableSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState({});
  const [downloadProgress, setDownloadProgress] = useState({});
  const [cacheSize, setCacheSize] = useState(0);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Carregar músicas baixadas
      const downloaded = await downloadManager.getDownloadedSongs();
      setDownloadedSongs(downloaded);
      
      // Carregar músicas disponíveis (não baixadas)
      const allSongs = [];
      if (liturgicalData && typeof liturgicalData === 'object') {
        Object.values(liturgicalData).forEach(category => {
          if (category && category.songs && Array.isArray(category.songs)) {
            category.songs.forEach(song => {
              if (!downloaded.find(d => d.id === song.id)) {
                allSongs.push(song);
              }
            });
          }
        });
      }
      setAvailableSongs(allSongs);
      
      // Carregar tamanho do cache
      const size = await downloadManager.getCacheSize();
      setCacheSize(size);
      
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      Alert.alert('Erro', 'Não foi possível carregar os dados de download.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadSong = async (song) => {
    try {
      setDownloading(prev => ({ ...prev, [song.id]: true }));
      setDownloadProgress(prev => ({ ...prev, [song.id]: 0 }));
      
      await downloadManager.downloadSong(song, (progress) => {
        setDownloadProgress(prev => ({ 
          ...prev, 
          [song.id]: progress.progress 
        }));
      });
      
      // Recarregar dados após download
      await loadData();
      
      Alert.alert(
        'Download Concluído',
        `A música "${song.title}" foi baixada com sucesso!`,
        [{ text: 'OK' }]
      );
      
    } catch (error) {
      console.error('Erro no download:', error);
      Alert.alert('Erro', 'Não foi possível baixar a música.');
    } finally {
      setDownloading(prev => ({ ...prev, [song.id]: false }));
      setDownloadProgress(prev => ({ ...prev, [song.id]: 0 }));
    }
  };

  const handleRemoveSong = (song) => {
    Alert.alert(
      'Remover Download',
      `Deseja remover "${song.title}" dos downloads?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            try {
              await downloadManager.removeSong(song.id);
              await loadData();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível remover a música.');
            }
          }
        }
      ]
    );
  };

  const handleClearCache = () => {
    Alert.alert(
      'Limpar Cache',
      'Isso removerá todas as músicas baixadas. Deseja continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            try {
              await downloadManager.clearCache();
              await loadData();
              Alert.alert('Sucesso', 'Cache limpo com sucesso!');
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível limpar o cache.');
            }
          }
        }
      ]
    );
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderDownloadedSong = ({ item }) => (
    <View style={styles.songItem}>
      <View style={styles.songInfo}>
        <Text style={styles.songTitle}>{item.title}</Text>
        <Text style={styles.songArtist}>{item.artist}</Text>
      </View>
      <View style={styles.songActions}>
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => {
            // Navegar para o player com a música baixada
            navigation.navigate('Player', { song: item });
          }}
        >
          <Ionicons name="play" size={20} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveSong(item)}
        >
          <Ionicons name="trash" size={20} color="#ff4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderAvailableSong = ({ item }) => {
    const isDownloading = downloading[item.id];
    const progress = downloadProgress[item.id] || 0;
    
    return (
      <View style={styles.songItem}>
        <View style={styles.songInfo}>
          <Text style={styles.songTitle}>{item.title}</Text>
          <Text style={styles.songArtist}>{item.artist}</Text>
          {isDownloading && (
            <View style={styles.progressContainer}>
              <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
              <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={[styles.downloadButton, isDownloading && styles.downloadingButton]}
          onPress={() => handleDownloadSong(item)}
          disabled={isDownloading}
        >
          {isDownloading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Ionicons name="download" size={20} color="#fff" />
          )}
        </TouchableOpacity>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={styles.loadingText}>Carregando downloads...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Downloads</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => setShowDownloadModal(true)}
          >
            <Ionicons name="add" size={24} color="#8B5CF6" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={handleClearCache}
          >
            <Ionicons name="trash" size={24} color="#8B5CF6" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Cache Info */}
      <View style={styles.cacheInfo}>
        <Text style={styles.cacheText}>
          Espaço usado: {formatFileSize(cacheSize)}
        </Text>
        <Text style={styles.cacheText}>
          Músicas baixadas: {downloadedSongs.length}
        </Text>
      </View>

      {/* Downloaded Songs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Músicas Baixadas</Text>
        {downloadedSongs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="download-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>Nenhuma música baixada</Text>
            <Text style={styles.emptySubtext}>
              Toque no botão + para baixar músicas
            </Text>
          </View>
        ) : (
          <FlatList
            data={downloadedSongs}
            renderItem={renderDownloadedSong}
            keyExtractor={(item) => item.id}
            style={styles.songsList}
          />
        )}
      </View>

      {/* Download Modal */}
      <Modal
        visible={showDownloadModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Baixar Músicas</Text>
            <TouchableOpacity
              onPress={() => setShowDownloadModal(false)}
            >
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={availableSongs}
            renderItem={renderAvailableSong}
            keyExtractor={(item) => item.id}
            style={styles.modalList}
          />
        </View>
      </Modal>
    </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 16,
  },
  cacheInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  cacheText: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  songsList: {
    flex: 1,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  songArtist: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  songActions: {
    flexDirection: 'row',
  },
  playButton: {
    backgroundColor: '#8B5CF6',
    padding: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  removeButton: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  downloadButton: {
    backgroundColor: '#8B5CF6',
    padding: 8,
    borderRadius: 20,
  },
  downloadingButton: {
    backgroundColor: '#999',
  },
  progressContainer: {
    marginTop: 8,
    height: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 2,
    position: 'relative',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 2,
  },
  progressText: {
    position: 'absolute',
    right: 0,
    top: -20,
    fontSize: 12,
    color: '#666',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalList: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 12,
  },
});

export default DownloadsScreen;