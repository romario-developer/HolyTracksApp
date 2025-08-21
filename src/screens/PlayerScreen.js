import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Alert
} from 'react-native';
import { Slider } from '@miblanchard/react-native-slider';

import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import audioService from '../utils/AudioService';

const { width } = Dimensions.get('window');

const PlayerScreen = ({ navigation, route }) => {
  const { song, season = { name: 'Tempo Comum', color: '#8B5CF6' }, moment = { name: 'Entrada' } } = route.params;
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [trackVolumes, setTrackVolumes] = useState({});
  const [isFavorite, setIsFavorite] = useState(false);
  const [sound, setSound] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [masterVolume, setMasterVolume] = useState(1.0);
  const [mutedTracks, setMutedTracks] = useState(new Set());
  const [soloTrack, setSoloTrack] = useState(null);
  const updateInterval = useRef(null);

  useEffect(() => {
    loadSong();
    
    return () => {
      if (updateInterval.current) {
        clearInterval(updateInterval.current);
      }
      audioService.cleanup();
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [song]);

  useEffect(() => {
    if (isPlaying) {
      updateInterval.current = setInterval(updatePlaybackStatus, 500);
    } else {
      if (updateInterval.current) {
        clearInterval(updateInterval.current);
      }
    }
    
    return () => {
      if (updateInterval.current) {
        clearInterval(updateInterval.current);
      }
    };
  }, [isPlaying]);

  const loadSong = async () => {
    setIsLoading(true);
    try {
      const success = await audioService.loadSong(song);
      if (success) {
        // Inicializar volumes das faixas
         const initialVolumes = {};
         song.tracks.forEach(track => {
           initialVolumes[track.id] = track.defaultVolume || 0.8;
         });
         setTrackVolumes(initialVolumes);
        
        // Obter duração da música
        const status = audioService.getPlaybackStatus();
        setDuration(status.duration);
      } else {
        Alert.alert('Erro', 'Não foi possível carregar a música');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Erro ao carregar música:', error);
      Alert.alert('Erro', 'Falha ao inicializar o player');
      navigation.goBack();
    } finally {
      setIsLoading(false);
    }
  };

  const updatePlaybackStatus = () => {
      const status = audioService.getPlaybackStatus();
      setPosition(status.position);
      setDuration(status.duration);
      setIsPlaying(status.isPlaying);
    };

  const togglePlayPause = async () => {
    try {
      if (isPlaying) {
        await audioService.pause();
      } else {
        await audioService.play();
      }
      setIsPlaying(!isPlaying);
      
      if (sound) {
        if (isPlaying) {
          await sound.pauseAsync();
        } else {
          await sound.playAsync();
        }
      } else {
        // Simular carregamento de áudio (em um app real, carregaria os arquivos)
        setDuration(parseDuration(song.duration));
      }
    } catch (error) {
      console.error('Erro ao reproduzir áudio:', error);
      Alert.alert('Erro', 'Falha ao controlar reprodução');
    }
  };

  const parseDuration = (durationStr) => {
    const [minutes, seconds] = durationStr.split(':').map(Number);
    return minutes * 60 + seconds;
  };

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = async (value) => {
     try {
        await audioService.setPosition(value);
        setPosition(value);
      } catch (error) {
        console.error('Erro ao buscar posição:', error);
      }
   };

  const handleMasterVolumeChange = async (volume) => {
    try {
      await audioService.setMasterVolume(volume);
      setMasterVolume(volume);
    } catch (error) {
      console.error('Erro ao alterar volume master:', error);
    }
  };

  const handleVolumeChange = async (trackId, volume) => {
     try {
       await audioService.setTrackVolume(trackId, volume);
       setTrackVolumes(prev => ({
         ...prev,
         [trackId]: volume
       }));
     } catch (error) {
       console.error('Erro ao alterar volume da faixa:', error);
     }
   };

  const toggleMute = async (trackId) => {
      try {
        await audioService.toggleMute(trackId);
        const newMutedTracks = new Set(mutedTracks);
        if (newMutedTracks.has(trackId)) {
          newMutedTracks.delete(trackId);
        } else {
          newMutedTracks.add(trackId);
        }
        setMutedTracks(newMutedTracks);
      } catch (error) {
        console.error('Erro ao alternar mute:', error);
      }
    };

   const toggleSolo = async (trackId) => {
      try {
        await audioService.setSoloTrack(trackId);
        setSoloTrack(soloTrack === trackId ? null : trackId);
      } catch (error) {
        console.error('Erro ao alternar solo:', error);
      }
    };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    // Aqui implementaria a lógica para salvar/remover dos favoritos
  };

  const renderTrackControl = (track) => {
    const volume = trackVolumes[track.id] || track.defaultVolume || 0.8;
    const isMuted = mutedTracks.has(track.id);
    const isSolo = soloTrack === track.id;

    return (
      <View key={track.id} style={styles.mixerChannel}>
        {/* Volume Value Display */}
        <View style={styles.volumeDisplay}>
          <Text style={styles.volumeText}>{Math.round(volume * 100)}</Text>
        </View>
        
        {/* Professional Vertical Slider */}
        <View style={styles.sliderContainer}>
          <Slider
            containerStyle={styles.verticalSlider}
            minimumValue={0}
            maximumValue={1}
            value={volume}
            onValueChange={(value) => handleVolumeChange(track.id, value)}
            minimumTrackTintColor={season.color}
            maximumTrackTintColor="#404040"
            thumbStyle={{ 
               backgroundColor: season.color,
               width: 20,
               height: 20,
               borderRadius: 10,
               shadowColor: '#000',
               shadowOffset: { width: 0, height: 2 },
               shadowOpacity: 0.3,
               shadowRadius: 3,
               elevation: 5
             }}
             trackStyle={{
               height: 6,
               borderRadius: 3,
               backgroundColor: '#404040'
             }}
            vertical={true}
          />
        </View>
        
        {/* Control Buttons */}
        <View style={styles.channelButtons}>
          <TouchableOpacity 
            style={[styles.channelButton, isSolo && styles.soloActive]}
            onPress={() => toggleSolo(track.id)}
          >
            <Text style={[styles.buttonText, isSolo && styles.soloText]}>SOLO</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.channelButton, isMuted && styles.muteActive]}
            onPress={() => toggleMute(track.id)}
          >
            <Text style={[styles.buttonText, isMuted && styles.muteText]}>MUTE</Text>
          </TouchableOpacity>
        </View>
        
        {/* Track Name */}
        <View style={styles.trackNameContainer}>
          <View style={[styles.trackColorIndicator, { backgroundColor: track.color }]} />
          <Text style={styles.mixerTrackName} numberOfLines={2}>{track.name}</Text>
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={styles.loadingText}>Carregando música...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: season.color + '10' }]}>
          <View style={styles.songInfo}>
            <Text style={styles.songTitle}>{song.title}</Text>
            <Text style={styles.songArtist}>{song.artist}</Text>
            <View style={styles.contextInfo}>
              <Text style={[styles.contextText, { color: season.color }]}>
                {season.name} • {moment.name}
              </Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.favoriteButton}
            onPress={toggleFavorite}
          >
            <Ionicons 
              name={isFavorite ? 'heart' : 'heart-outline'} 
              size={24} 
              color={isFavorite ? '#E74C3C' : '#999'} 
            />
          </TouchableOpacity>
        </View>

        {/* Player Controls */}
        <View style={styles.playerSection}>
          <View style={styles.progressContainer}>
            <Text style={styles.timeText}>{formatTime(position)}</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: duration > 0 ? `${(position / duration) * 100}%` : '0%',
                    backgroundColor: season.color 
                  }
                ]} 
              />
            </View>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>

          <View style={styles.controlsContainer}>
            <TouchableOpacity style={styles.controlButton}>
              <Ionicons name="play-skip-back" size={24} color="#666" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.playButton, { backgroundColor: season.color }]}
              onPress={togglePlayPause}
            >
              <Ionicons 
                name={isPlaying ? 'pause' : 'play'} 
                size={32} 
                color="#FFF" 
              />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.controlButton}>
              <Ionicons name="play-skip-forward" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Mixer Console */}
        <View style={styles.mixerSection}>
          <Text style={styles.sectionTitle}>Mesa de Mixagem</Text>
          <Text style={styles.sectionSubtitle}>
            Controle individual de cada faixa
          </Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.mixerScrollView}>
            <View style={styles.mixerContainer}>
              {song.tracks.map(renderTrackControl)}
            </View>
          </ScrollView>
        </View>

        {/* Master Controls */}
        <View style={styles.masterSection}>
          <Text style={styles.sectionTitle}>Controles Gerais</Text>
          
          <View style={styles.trackControl}>
            <View style={styles.trackHeader}>
              <Ionicons name="volume-high" size={20} color={season.color} style={{marginRight: 10}} />
              <Text style={styles.trackName}>Volume Geral</Text>
              <Text style={styles.volumeValue}>{Math.round(masterVolume * 100)}%</Text>
            </View>
            
            <Slider
              style={styles.volumeSlider}
              minimumValue={0}
              maximumValue={1}
              value={masterVolume}
              onValueChange={handleMasterVolumeChange}
              minimumTrackTintColor={season.color}
              maximumTrackTintColor="#DDD"
              thumbStyle={{ backgroundColor: season.color }}
            />
          </View>
          
          <View style={styles.masterControls}>
            <TouchableOpacity 
              style={styles.masterButton}
              onPress={() => {
                // Reset todos os volumes para padrão
                song.tracks.forEach(track => {
                  handleVolumeChange(track.id, track.defaultVolume || 0.8);
                });
                handleMasterVolumeChange(1.0);
                setMutedTracks(new Set());
                setSoloTrack(null);
              }}
            >
              <Ionicons name="refresh" size={20} color={season.color} />
              <Text style={styles.masterButtonText}>Reset Mixer</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.masterButton}
              onPress={() => {
                // Mutar/desmutar todas as faixas
                if (mutedTracks.size === song.tracks.length) {
                  setMutedTracks(new Set());
                } else {
                  const allTracks = new Set(song.tracks.map(t => t.id));
                  setMutedTracks(allTracks);
                }
              }}
            >
              <Ionicons 
                name={mutedTracks.size === song.tracks.length ? "volume-mute" : "volume-high"} 
                size={20} 
                color={season.color} 
              />
              <Text style={styles.masterButtonText}>
                {mutedTracks.size === song.tracks.length ? "Unmute All" : "Mute All"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-start',
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  songArtist: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  contextInfo: {
    flexDirection: 'row',
  },
  contextText: {
    fontSize: 14,
    fontWeight: '500',
  },
  favoriteButton: {
    padding: 8,
  },
  playerSection: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  timeText: {
    fontSize: 12,
    color: '#666',
    width: 40,
    textAlign: 'center',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginHorizontal: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButton: {
    padding: 15,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  mixerSection: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3.84,
    elevation: 3,
  },
  mixerScrollView: {
    flexGrow: 0,
  },
  mixerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  mixerChannel: {
    width: 80,
    height: 300,
    backgroundColor: '#2a2a2a',
    marginHorizontal: 5,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  volumeDisplay: {
    width: 40,
    height: 25,
    backgroundColor: '#000',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  volumeText: {
    color: '#00ff00',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  sliderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15,
    paddingHorizontal: 10,
  },
  verticalSlider: {
    width: 180,
    height: 30,
    transform: [{ rotate: '-90deg' }],
  },
  channelButtons: {
    width: '100%',
    marginBottom: 8,
  },
  channelButton: {
    backgroundColor: '#404040',
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 4,
    marginBottom: 4,
    alignItems: 'center',
  },
  soloActive: {
    backgroundColor: '#F39C12',
  },
  muteActive: {
    backgroundColor: '#E74C3C',
  },
  buttonText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold',
  },
  soloText: {
    color: '#000',
  },
  muteText: {
    color: '#fff',
  },
  trackNameContainer: {
    alignItems: 'center',
    width: '100%',
  },
  mixerTrackName: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 20,
  },
  trackControl: {
    marginBottom: 20,
  },
  trackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  muteButton: {
    padding: 5,
    marginRight: 10,
  },
  trackName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  volumeValue: {
    fontSize: 12,
    color: '#666',
    width: 40,
    textAlign: 'right',
  },
  volumeSlider: {
    width: '100%',
    height: 40,
  },
  masterSection: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  masterControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  masterButton: {
    alignItems: 'center',
    padding: 10,
  },
  masterButtonText: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
  loadingText: {
     fontSize: 16,
     color: '#666',
     textAlign: 'center',
   },
   loadingContainer: {
     flex: 1,
     justifyContent: 'center',
     alignItems: 'center',
     backgroundColor: '#F5F5F5',
   },
   trackInfo: {
     flexDirection: 'row',
     alignItems: 'center',
     flex: 1,
   },
   trackColorIndicator: {
     width: 12,
     height: 12,
     borderRadius: 6,
     marginRight: 8,
   },
   trackInstrument: {
     fontSize: 12,
     color: '#999',
     marginLeft: 4,
   },
});

export default PlayerScreen;