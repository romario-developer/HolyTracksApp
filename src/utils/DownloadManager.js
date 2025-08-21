// Gerenciador de downloads e cache offline para Holy Tracks
import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, Platform } from 'react-native';

// Verificar se estamos em ambiente web
const isWeb = Platform.OS === 'web';

class DownloadManager {
  constructor() {
    this.downloadQueue = [];
    this.isDownloading = false;
    this.downloadProgress = {};
    this.cacheDirectory = FileSystem.documentDirectory + 'holy_tracks_cache/';
  }

  // Inicializar o diretório de cache
  async initializeCache() {
    try {
      if (isWeb) {
        // Em web, não precisamos criar diretórios físicos
        console.log('Cache inicializado para web');
        return;
      }
      
      const dirInfo = await FileSystem.getInfoAsync(this.cacheDirectory);
      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(this.cacheDirectory, { intermediates: true });
        console.log('Diretório de cache criado:', this.cacheDirectory);
      }
    } catch (error) {
      console.error('Erro ao inicializar cache:', error);
    }
  }

  // Verificar se um arquivo está em cache
  async isFileCached(songId, trackId) {
    try {
      if (isWeb) {
        // Em web, verificar no AsyncStorage
        const downloadedSongs = await this.getDownloadedSongs();
        return downloadedSongs.some(song => song.id === songId);
      }
      
      const fileName = `${songId}_${trackId}.mp3`;
      const filePath = this.cacheDirectory + fileName;
      const fileInfo = await FileSystem.getInfoAsync(filePath);
      return fileInfo.exists;
    } catch (error) {
      console.error('Erro ao verificar cache:', error);
      return false;
    }
  }

  // Obter caminho do arquivo em cache
  getCachedFilePath(songId, trackId) {
    const fileName = `${songId}_${trackId}.mp3`;
    return this.cacheDirectory + fileName;
  }

  // Baixar uma música completa (todas as faixas)
  async downloadSong(song, onProgress = null) {
    try {
      await this.initializeCache();
      
      const totalTracks = song.tracks.length;
      let completedTracks = 0;
      
      for (const track of song.tracks) {
        if (await this.isFileCached(song.id, track.id)) {
          console.log(`Faixa já em cache: ${track.name}`);
          completedTracks++;
          if (onProgress) {
            onProgress({
              songId: song.id,
              trackId: track.id,
              progress: completedTracks / totalTracks,
              status: 'cached'
            });
          }
          continue;
        }

        // Simular download (em produção, usar URL real)
        const downloadUrl = track.audioFile || `https://example.com/audio/${song.id}/${track.id}.mp3`;
        const localPath = this.getCachedFilePath(song.id, track.id);
        
        console.log(`Iniciando download: ${track.name}`);
        
        // Para demonstração, criar arquivo simulado
        await this.simulateDownload(localPath, track.name, (progress) => {
          if (onProgress) {
            onProgress({
              songId: song.id,
              trackId: track.id,
              progress: (completedTracks + progress) / totalTracks,
              status: 'downloading'
            });
          }
        });
        
        completedTracks++;
        
        if (onProgress) {
          onProgress({
            songId: song.id,
            trackId: track.id,
            progress: completedTracks / totalTracks,
            status: 'completed'
          });
        }
      }
      
      // Salvar informações da música baixada
      await this.saveSongMetadata(song);
      
      return true;
    } catch (error) {
      console.error('Erro ao baixar música:', error);
      throw error;
    }
  }

  // Simular download para demonstração
  async simulateDownload(filePath, trackName, onProgress) {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 0.1;
        onProgress(progress);
        
        if (progress >= 1) {
          clearInterval(interval);
          // Criar arquivo simulado
          FileSystem.writeAsStringAsync(
            filePath,
            `Arquivo de áudio simulado para: ${trackName}\nData: ${new Date().toISOString()}`,
            { encoding: FileSystem.EncodingType.UTF8 }
          ).then(() => {
            console.log(`Download simulado concluído: ${trackName}`);
            resolve();
          });
        }
      }, 200);
    });
  }

  // Salvar metadados da música
  async saveSongMetadata(song) {
    try {
      const key = `song_metadata_${song.id}`;
      const metadata = {
        id: song.id,
        title: song.title,
        artist: song.artist,
        downloadDate: new Date().toISOString(),
        tracks: song.tracks.map(track => ({
          id: track.id,
          name: track.name,
          instrument: track.instrument,
          color: track.color,
          defaultVolume: track.defaultVolume
        }))
      };
      
      await AsyncStorage.setItem(key, JSON.stringify(metadata));
      
      // Adicionar à lista de músicas baixadas
      const downloadedSongs = await this.getDownloadedSongs();
      if (!downloadedSongs.find(s => s.id === song.id)) {
        downloadedSongs.push({ id: song.id, title: song.title, artist: song.artist });
        await AsyncStorage.setItem('downloaded_songs', JSON.stringify(downloadedSongs));
      }
    } catch (error) {
      console.error('Erro ao salvar metadados:', error);
    }
  }

  // Obter lista de músicas baixadas
  async getDownloadedSongs() {
    try {
      const data = await AsyncStorage.getItem('downloaded_songs');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Erro ao obter músicas baixadas:', error);
      return [];
    }
  }

  // Obter metadados de uma música
  async getSongMetadata(songId) {
    try {
      const key = `song_metadata_${songId}`;
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Erro ao obter metadados:', error);
      return null;
    }
  }

  // Remover música do cache
  async removeSong(songId) {
    try {
      const metadata = await this.getSongMetadata(songId);
      if (!metadata) return false;
      
      // Remover arquivos de áudio
      for (const track of metadata.tracks) {
        const filePath = this.getCachedFilePath(songId, track.id);
        const fileInfo = await FileSystem.getInfoAsync(filePath);
        if (fileInfo.exists) {
          await FileSystem.deleteAsync(filePath);
        }
      }
      
      // Remover metadados
      await AsyncStorage.removeItem(`song_metadata_${songId}`);
      
      // Remover da lista de músicas baixadas
      const downloadedSongs = await this.getDownloadedSongs();
      const updatedSongs = downloadedSongs.filter(s => s.id !== songId);
      await AsyncStorage.setItem('downloaded_songs', JSON.stringify(updatedSongs));
      
      return true;
    } catch (error) {
      console.error('Erro ao remover música:', error);
      return false;
    }
  }

  // Obter tamanho do cache
  async getCacheSize() {
    try {
      if (isWeb) {
        // Em web, simular tamanho do cache usando AsyncStorage
        const downloadedSongs = await this.getDownloadedSongs();
        // Estimar ~5MB por música
        return downloadedSongs.length * 5 * 1024 * 1024;
      }
      
      const dirInfo = await FileSystem.getInfoAsync(this.cacheDirectory);
      if (!dirInfo.exists) return 0;
      
      const files = await FileSystem.readDirectoryAsync(this.cacheDirectory);
      let totalSize = 0;
      
      for (const file of files) {
        const filePath = this.cacheDirectory + file;
        const fileInfo = await FileSystem.getInfoAsync(filePath);
        totalSize += fileInfo.size || 0;
      }
      
      return totalSize;
    } catch (error) {
      console.error('Erro ao calcular tamanho do cache:', error);
      return 0;
    }
  }

  // Limpar todo o cache
  async clearCache() {
    try {
      if (!isWeb) {
        const dirInfo = await FileSystem.getInfoAsync(this.cacheDirectory);
        if (dirInfo.exists) {
          await FileSystem.deleteAsync(this.cacheDirectory);
          await this.initializeCache();
        }
      }
      
      // Limpar dados do AsyncStorage
      await AsyncStorage.removeItem('downloaded_songs');
      const keys = await AsyncStorage.getAllKeys();
      const metadataKeys = keys.filter(key => key.startsWith('song_metadata_'));
      await AsyncStorage.multiRemove(metadataKeys);
      
      return true;
    } catch (error) {
      console.error('Erro ao limpar cache:', error);
      return false;
    }
  }
}

// Instância singleton
const downloadManager = new DownloadManager();
export default downloadManager;