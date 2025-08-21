import { Audio } from 'expo-av';
import { Alert } from 'react-native';
import AudioSimulator from './AudioSimulator';

class AudioService {
  constructor() {
    this.sounds = {}; // Armazena instâncias de Sound para cada faixa
    this.isPlaying = false;
    this.currentSong = null;
    this.position = 0;
    this.duration = 0;
    this.volumes = {}; // Volume individual de cada faixa
    this.mutedTracks = new Set(); // Faixas mutadas
    this.masterVolume = 1.0;
    this.soloTrack = null; // Faixa em modo solo
    
    // Configurar modo de áudio
    this.setupAudio();
  }

  async setupAudio() {
    try {
      // Configuração específica para web e mobile
      const audioConfig = {
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      };
      
      // Adicionar configurações específicas apenas se não estiver na web
      if (typeof window === 'undefined' || !window.navigator) {
        audioConfig.interruptionModeIOS = Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX;
        audioConfig.interruptionModeAndroid = Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX;
      }
      
      await Audio.setAudioModeAsync(audioConfig);
      console.log('Modo de áudio configurado com sucesso');
    } catch (error) {
      console.error('Erro ao configurar modo de áudio:', error);
    }
  }

  async loadSong(song) {
    try {
      // Limpar sons anteriores
      await this.unloadCurrentSong();
      
      this.currentSong = song;
      this.sounds = {};
      this.volumes = {};
      this.mutedTracks.clear();
      this.soloTrack = null;
      
      // Carregar cada faixa da música
      for (const track of song.tracks) {
        try {
          console.log(`Carregando faixa: ${track.name}`);
          
          let sound;
          
          // Detectar se está rodando no web browser
          const isWeb = typeof window !== 'undefined' && window.navigator;
          
          // Tentar carregar arquivo real primeiro
          const audioUrl = isWeb ? track.demoUrl : track.localUrl;
          
          if (audioUrl) {
            try {
              // Determinar a fonte do áudio
              let audioSource;
              if (typeof audioUrl === 'string') {
                audioSource = { uri: audioUrl };
                console.log(`🌐 Carregando faixa ${track.name} de URL (${isWeb ? 'web' : 'mobile'}): ${audioUrl}`);
              } else {
                // Assumir que é um require() direto (mobile)
                audioSource = audioUrl;
                console.log(`📱 Carregando faixa ${track.name} de arquivo local:`, audioSource);
              }
              
              console.log(`🎵 Tentando carregar faixa: ${track.name}`);
              const { sound: realSound } = await Audio.Sound.createAsync(
                audioSource,
                { shouldPlay: false, isLooping: false }
              );
              sound = realSound;
              console.log(`✅ Faixa real carregada com sucesso: ${track.name}`);
            } catch (realAudioError) {
              console.error(`❌ Erro ao carregar áudio real para ${track.name}, usando simulador:`, realAudioError.message);
              sound = new AudioSimulator();
            }
          } else {
            // Fallback para simulador
            console.log(`⚠️ Nenhuma URL de áudio disponível para ${track.name}, usando simulador`);
            sound = new AudioSimulator();
          }
          
          // Configurar callback de status para a primeira faixa (master)
          if (Object.keys(this.sounds).length === 0) {
            if (sound.setOnPlaybackStatusUpdate) {
              sound.setOnPlaybackStatusUpdate((status) => {
                if (status.isLoaded) {
                  this.position = status.positionMillis || 0;
                  this.duration = status.durationMillis || 240000;
                  this.isPlaying = status.isPlaying || false;
                }
              });
            }
          }
          
          this.sounds[track.id] = sound;
          this.volumes[track.id] = track.defaultVolume || 0.8;
          
        } catch (trackError) {
          console.warn(`Erro ao carregar faixa ${track.name}:`, trackError);
          // Fallback para simulador básico
          const sound = new AudioSimulator();
          this.sounds[track.id] = sound;
          this.volumes[track.id] = track.defaultVolume || 0.8;
        }
      }
      
      console.log(`Música "${song.title}" carregada com ${song.tracks.length} faixas`);
      return true;
    } catch (error) {
      console.error('Erro ao carregar música:', error);
      Alert.alert('Erro', 'Não foi possível carregar a música');
      return false;
    }
  }

  async play() {
    try {
      if (!this.currentSong || Object.keys(this.sounds).length === 0) {
        throw new Error('Nenhuma música carregada');
      }

      // Reproduzir todas as faixas sincronizadamente
      const playPromises = Object.entries(this.sounds).map(async ([trackId, sound]) => {
        try {
          // Verificar se o som está carregado antes de tentar operações
          const status = await sound.getStatusAsync();
          if (!status.isLoaded) {
            console.warn(`⚠️ Faixa ${trackId} não está carregada, pulando...`);
            return;
          }
          
          const effectiveVolume = this.calculateEffectiveVolume(trackId);
          await sound.setVolumeAsync(effectiveVolume);
          return sound.playAsync();
        } catch (trackError) {
          console.error(`❌ Erro ao reproduzir faixa ${trackId}:`, trackError.message);
          // Continuar com outras faixas mesmo se uma falhar
          return;
        }
      });

      await Promise.all(playPromises);
      this.isPlaying = true;
      console.log('🎵 Reprodução iniciada');
    } catch (error) {
      console.error('❌ Erro ao reproduzir:', error);
      Alert.alert('Erro', 'Não foi possível reproduzir a música');
    }
  }

  async pause() {
    try {
      const pausePromises = Object.values(this.sounds).map(async (sound) => {
        try {
          const status = await sound.getStatusAsync();
          if (status.isLoaded) {
            return sound.pauseAsync();
          }
        } catch (error) {
          console.warn('⚠️ Erro ao pausar faixa:', error.message);
        }
      });
      await Promise.all(pausePromises);
      this.isPlaying = false;
      console.log('Reprodução pausada');
    } catch (error) {
      console.error('Erro ao pausar:', error);
    }
  }

  async stop() {
    try {
      const stopPromises = Object.values(this.sounds).map(sound => 
        sound.stopAsync()
      );
      await Promise.all(stopPromises);
      this.isPlaying = false;
      this.position = 0;
      console.log('Reprodução parada');
    } catch (error) {
      console.error('Erro ao parar:', error);
    }
  }

  async setPosition(positionMillis) {
    try {
      const setPositionPromises = Object.values(this.sounds).map(sound => 
        sound.setPositionAsync(positionMillis)
      );
      await Promise.all(setPositionPromises);
      this.position = positionMillis;
    } catch (error) {
      console.error('Erro ao definir posição:', error);
    }
  }

  async setTrackVolume(trackId, volume) {
    try {
      this.volumes[trackId] = Math.max(0, Math.min(1, volume));
      
      if (this.sounds[trackId]) {
        const status = await this.sounds[trackId].getStatusAsync();
        if (status.isLoaded) {
          const effectiveVolume = this.calculateEffectiveVolume(trackId);
          await this.sounds[trackId].setVolumeAsync(effectiveVolume);
        }
      }
    } catch (error) {
      console.error('❌ Erro ao definir volume da faixa:', error);
    }
  }

  async setMasterVolume(volume) {
    try {
      this.masterVolume = Math.max(0, Math.min(1, volume));
      
      // Atualizar volume de todas as faixas
      const updatePromises = Object.keys(this.sounds).map(async (trackId) => {
        const effectiveVolume = this.calculateEffectiveVolume(trackId);
        return this.sounds[trackId].setVolumeAsync(effectiveVolume);
      });
      
      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Erro ao definir volume master:', error);
    }
  }

  async toggleMute(trackId) {
    if (this.mutedTracks.has(trackId)) {
      this.mutedTracks.delete(trackId);
    } else {
      this.mutedTracks.add(trackId);
    }
    
    if (this.sounds[trackId]) {
      const effectiveVolume = this.calculateEffectiveVolume(trackId);
      await this.sounds[trackId].setVolumeAsync(effectiveVolume);
    }
  }

  async setSoloTrack(trackId) {
    this.soloTrack = this.soloTrack === trackId ? null : trackId;
    
    // Atualizar volume de todas as faixas
    const updatePromises = Object.keys(this.sounds).map(async (id) => {
      const effectiveVolume = this.calculateEffectiveVolume(id);
      return this.sounds[id].setVolumeAsync(effectiveVolume);
    });
    
    await Promise.all(updatePromises);
  }

  calculateEffectiveVolume(trackId) {
    // Se está mutado, volume = 0
    if (this.mutedTracks.has(trackId)) {
      return 0;
    }
    
    // Se há uma faixa em solo e não é esta, volume = 0
    if (this.soloTrack && this.soloTrack !== trackId) {
      return 0;
    }
    
    // Volume normal: volume da faixa * volume master
    return (this.volumes[trackId] || 0.8) * this.masterVolume;
  }

  async unloadCurrentSong() {
    try {
      if (Object.keys(this.sounds).length > 0) {
        await this.stop();
        
        const unloadPromises = Object.values(this.sounds).map(sound => 
          sound.unloadAsync()
        );
        await Promise.all(unloadPromises);
        
        this.sounds = {};
        this.currentSong = null;
        console.log('Música anterior descarregada');
      }
    } catch (error) {
      console.error('Erro ao descarregar música:', error);
    }
  }

  getPlaybackStatus() {
    return {
      isPlaying: this.isPlaying,
      position: this.position,
      duration: this.duration,
      currentSong: this.currentSong,
      volumes: { ...this.volumes },
      mutedTracks: new Set(this.mutedTracks),
      masterVolume: this.masterVolume,
      soloTrack: this.soloTrack,
    };
  }

  isTrackMuted(trackId) {
    return this.mutedTracks.has(trackId);
  }

  isTrackSolo(trackId) {
    return this.soloTrack === trackId;
  }

  getTrackVolume(trackId) {
    return this.volumes[trackId] || 0.8;
  }

  // Cleanup quando o componente for desmontado
  async cleanup() {
    await this.unloadCurrentSong();
  }
}

// Singleton instance
const audioService = new AudioService();
export default audioService;