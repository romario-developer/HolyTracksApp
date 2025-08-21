// Gerenciador de playlists personalizadas para Holy Tracks
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

class PlaylistManager {
  constructor() {
    this.playlists = [];
    this.currentPlaylist = null;
  }

  // Carregar todas as playlists
  async loadPlaylists() {
    try {
      const data = await AsyncStorage.getItem('user_playlists');
      this.playlists = data ? JSON.parse(data) : [];
      
      // Criar playlist padrão se não existir nenhuma
      if (this.playlists.length === 0) {
        await this.createDefaultPlaylist();
      }
      
      return this.playlists;
    } catch (error) {
      console.error('Erro ao carregar playlists:', error);
      return [];
    }
  }

  // Criar playlist padrão para demonstração
  async createDefaultPlaylist() {
    try {
      const defaultPlaylist = {
        id: 'default-multitrack',
        name: 'Demonstração Multitrack',
        description: 'Playlist com músicas para testar o sistema multitrack',
        songs: [
          {
            id: 1,
            title: 'Vem, Espírito Santo',
            artist: 'Comunidade Católica Shalom',
            duration: '4:32',
            liturgicalSeason: 'pascoa',
            massMoment: 'entrada',
            audioFolder: 'assets/audio/samples/vem-espirito-santo/',
            tracks: [
              { 
                id: 'vocal', 
                name: 'Vocal Principal', 
                instrument: 'voice',
                audioFile: 'assets/audio/samples/vem-espirito-santo/vocal.mp3',
                demoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
                localUrl: require('../../assets/audio/samples/vem-espirito-santo/vocal.mp3'),
                defaultVolume: 0.9,
                color: '#FF6B6B'
              },
              { 
                id: 'backing', 
                name: 'Backing Vocals', 
                instrument: 'voice',
                audioFile: 'assets/audio/samples/vem-espirito-santo/backing.mp3',
                demoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
                localUrl: require('../../assets/audio/samples/vem-espirito-santo/backing.mp3'),
                defaultVolume: 0.7,
                color: '#4ECDC4'
              },
              { 
                id: 'guitar', 
                name: 'Violão', 
                instrument: 'guitar',
                audioFile: 'assets/audio/samples/vem-espirito-santo/guitar.mp3',
                demoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
                localUrl: require('../../assets/audio/samples/vem-espirito-santo/guitar.mp3'),
                defaultVolume: 0.8,
                color: '#45B7D1'
              },
              { 
                id: 'bass', 
                name: 'Baixo', 
                instrument: 'bass',
                audioFile: 'assets/audio/samples/vem-espirito-santo/bass.mp3',
                demoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
                localUrl: require('../../assets/audio/samples/vem-espirito-santo/bass.mp3'),
                defaultVolume: 0.8,
                color: '#96CEB4'
              },
              { 
                id: 'drums', 
                name: 'Bateria', 
                instrument: 'drums',
                audioFile: 'assets/audio/samples/vem-espirito-santo/drums.mp3',
                demoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3',
                localUrl: require('../../assets/audio/samples/vem-espirito-santo/drums.mp3'),
                defaultVolume: 0.7,
                color: '#FFEAA7'
              }
            ],
            isFavorite: false
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isPublic: false,
        coverColor: '#8B5CF6',
      };

      this.playlists.push(defaultPlaylist);
      await this.savePlaylists();
      
      return defaultPlaylist;
    } catch (error) {
      console.error('Erro ao criar playlist padrão:', error);
      throw error;
    }
  }

  // Salvar playlists
  async savePlaylists() {
    try {
      await AsyncStorage.setItem('user_playlists', JSON.stringify(this.playlists));
      return true;
    } catch (error) {
      console.error('Erro ao salvar playlists:', error);
      return false;
    }
  }

  // Criar nova playlist
  async createPlaylist(name, description = '') {
    try {
      const newPlaylist = {
        id: Date.now().toString(),
        name: name.trim(),
        description: description.trim(),
        songs: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isPublic: false,
        coverColor: this.getRandomColor(),
      };

      // Verificar se já existe uma playlist com o mesmo nome
      const existingPlaylist = this.playlists.find(
        p => p.name.toLowerCase() === name.toLowerCase().trim()
      );
      
      if (existingPlaylist) {
        throw new Error('Já existe uma playlist com este nome');
      }

      this.playlists.push(newPlaylist);
      await this.savePlaylists();
      
      return newPlaylist;
    } catch (error) {
      console.error('Erro ao criar playlist:', error);
      throw error;
    }
  }

  // Obter cor aleatória para a playlist
  getRandomColor() {
    const colors = [
      '#8B5CF6', // Roxo
      '#3B82F6', // Azul
      '#10B981', // Verde
      '#F59E0B', // Amarelo
      '#EF4444', // Vermelho
      '#8B5A2B', // Marrom
      '#6B7280', // Cinza
      '#EC4899', // Rosa
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  // Adicionar música à playlist
  async addSongToPlaylist(playlistId, song) {
    try {
      const playlist = this.playlists.find(p => p.id === playlistId);
      if (!playlist) {
        throw new Error('Playlist não encontrada');
      }

      // Verificar se a música já está na playlist
      const existingSong = playlist.songs.find(s => s.id === song.id);
      if (existingSong) {
        throw new Error('Esta música já está na playlist');
      }

      playlist.songs.push({
        id: song.id,
        title: song.title,
        artist: song.artist,
        duration: song.duration || 240000, // 4 minutos padrão
        addedAt: new Date().toISOString(),
      });
      
      playlist.updatedAt = new Date().toISOString();
      await this.savePlaylists();
      
      return playlist;
    } catch (error) {
      console.error('Erro ao adicionar música à playlist:', error);
      throw error;
    }
  }

  // Remover música da playlist
  async removeSongFromPlaylist(playlistId, songId) {
    try {
      const playlist = this.playlists.find(p => p.id === playlistId);
      if (!playlist) {
        throw new Error('Playlist não encontrada');
      }

      playlist.songs = playlist.songs.filter(s => s.id !== songId);
      playlist.updatedAt = new Date().toISOString();
      await this.savePlaylists();
      
      return playlist;
    } catch (error) {
      console.error('Erro ao remover música da playlist:', error);
      throw error;
    }
  }

  // Reordenar músicas na playlist
  async reorderSongs(playlistId, fromIndex, toIndex) {
    try {
      const playlist = this.playlists.find(p => p.id === playlistId);
      if (!playlist) {
        throw new Error('Playlist não encontrada');
      }

      const songs = [...playlist.songs];
      const [movedSong] = songs.splice(fromIndex, 1);
      songs.splice(toIndex, 0, movedSong);
      
      playlist.songs = songs;
      playlist.updatedAt = new Date().toISOString();
      await this.savePlaylists();
      
      return playlist;
    } catch (error) {
      console.error('Erro ao reordenar músicas:', error);
      throw error;
    }
  }

  // Editar playlist
  async editPlaylist(playlistId, updates) {
    try {
      const playlist = this.playlists.find(p => p.id === playlistId);
      if (!playlist) {
        throw new Error('Playlist não encontrada');
      }

      // Verificar se o novo nome já existe (se estiver sendo alterado)
      if (updates.name && updates.name !== playlist.name) {
        const existingPlaylist = this.playlists.find(
          p => p.id !== playlistId && p.name.toLowerCase() === updates.name.toLowerCase().trim()
        );
        
        if (existingPlaylist) {
          throw new Error('Já existe uma playlist com este nome');
        }
      }

      // Aplicar atualizações
      Object.assign(playlist, {
        ...updates,
        updatedAt: new Date().toISOString(),
      });
      
      await this.savePlaylists();
      return playlist;
    } catch (error) {
      console.error('Erro ao editar playlist:', error);
      throw error;
    }
  }

  // Deletar playlist
  async deletePlaylist(playlistId) {
    try {
      const index = this.playlists.findIndex(p => p.id === playlistId);
      if (index === -1) {
        throw new Error('Playlist não encontrada');
      }

      this.playlists.splice(index, 1);
      await this.savePlaylists();
      
      return true;
    } catch (error) {
      console.error('Erro ao deletar playlist:', error);
      throw error;
    }
  }

  // Obter playlist por ID
  getPlaylistById(playlistId) {
    return this.playlists.find(p => p.id === playlistId) || null;
  }

  // Obter todas as playlists
  getAllPlaylists() {
    return this.playlists;
  }

  // Duplicar playlist
  async duplicatePlaylist(playlistId, newName) {
    try {
      const originalPlaylist = this.playlists.find(p => p.id === playlistId);
      if (!originalPlaylist) {
        throw new Error('Playlist não encontrada');
      }

      const duplicatedPlaylist = {
        ...originalPlaylist,
        id: Date.now().toString(),
        name: newName || `${originalPlaylist.name} (Cópia)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        coverColor: this.getRandomColor(),
      };

      this.playlists.push(duplicatedPlaylist);
      await this.savePlaylists();
      
      return duplicatedPlaylist;
    } catch (error) {
      console.error('Erro ao duplicar playlist:', error);
      throw error;
    }
  }

  // Buscar playlists
  searchPlaylists(query) {
    const searchTerm = query.toLowerCase().trim();
    return this.playlists.filter(playlist => 
      playlist.name.toLowerCase().includes(searchTerm) ||
      playlist.description.toLowerCase().includes(searchTerm) ||
      playlist.songs.some(song => 
        song.title.toLowerCase().includes(searchTerm) ||
        song.artist.toLowerCase().includes(searchTerm)
      )
    );
  }

  // Obter estatísticas das playlists
  getPlaylistStats() {
    const totalPlaylists = this.playlists.length;
    const totalSongs = this.playlists.reduce((sum, playlist) => sum + playlist.songs.length, 0);
    const averageSongsPerPlaylist = totalPlaylists > 0 ? Math.round(totalSongs / totalPlaylists) : 0;
    
    const mostPopularPlaylist = this.playlists.reduce((max, playlist) => 
      playlist.songs.length > (max?.songs?.length || 0) ? playlist : max, null
    );

    return {
      totalPlaylists,
      totalSongs,
      averageSongsPerPlaylist,
      mostPopularPlaylist,
    };
  }

  // Exportar playlist (para compartilhamento)
  exportPlaylist(playlistId) {
    const playlist = this.getPlaylistById(playlistId);
    if (!playlist) {
      throw new Error('Playlist não encontrada');
    }

    return {
      name: playlist.name,
      description: playlist.description,
      songs: playlist.songs.map(song => ({
        title: song.title,
        artist: song.artist,
      })),
      exportedAt: new Date().toISOString(),
      appName: 'Holy Tracks',
    };
  }

  // Importar playlist
  async importPlaylist(playlistData) {
    try {
      const importedPlaylist = await this.createPlaylist(
        playlistData.name || 'Playlist Importada',
        playlistData.description || 'Playlist importada de outro dispositivo'
      );

      // Adicionar músicas (se existirem no sistema)
      if (playlistData.songs && Array.isArray(playlistData.songs)) {
        for (const songData of playlistData.songs) {
          // Aqui você precisaria buscar a música no sistema
          // Por enquanto, vamos apenas adicionar as informações básicas
          importedPlaylist.songs.push({
            id: `imported_${Date.now()}_${Math.random()}`,
            title: songData.title,
            artist: songData.artist,
            duration: 240000,
            addedAt: new Date().toISOString(),
            isImported: true,
          });
        }
      }

      await this.savePlaylists();
      return importedPlaylist;
    } catch (error) {
      console.error('Erro ao importar playlist:', error);
      throw error;
    }
  }
}

// Instância singleton
const playlistManager = new PlaylistManager();
export default playlistManager;