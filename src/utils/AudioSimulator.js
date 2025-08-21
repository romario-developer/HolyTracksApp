// Simulador de áudio para demonstração do Holy Tracks
// Este arquivo simula o comportamento de reprodução de áudio quando não há arquivos reais

class AudioSimulator {
  constructor() {
    this.isPlaying = false;
    this.position = 0;
    this.duration = 240000; // 4 minutos em millisegundos
    this.volume = 1.0;
    this.updateInterval = null;
    this.statusCallback = null;
  }

  async playAsync() {
    this.isPlaying = true;
    this.startPositionUpdate();
    this.notifyStatusUpdate();
    return { status: 'playing' };
  }

  async pauseAsync() {
    this.isPlaying = false;
    this.stopPositionUpdate();
    this.notifyStatusUpdate();
    return { status: 'paused' };
  }

  async stopAsync() {
    this.isPlaying = false;
    this.position = 0;
    this.stopPositionUpdate();
    this.notifyStatusUpdate();
    return { status: 'stopped' };
  }

  async setPositionAsync(positionMillis) {
    this.position = Math.max(0, Math.min(positionMillis, this.duration));
    this.notifyStatusUpdate();
    return { status: 'positioned' };
  }

  async setVolumeAsync(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    return { status: 'volume_set' };
  }

  async unloadAsync() {
    this.stopPositionUpdate();
    this.isPlaying = false;
    this.position = 0;
    return { status: 'unloaded' };
  }

  setOnPlaybackStatusUpdate(callback) {
    this.statusCallback = callback;
  }

  startPositionUpdate() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
    
    this.updateInterval = setInterval(() => {
      if (this.isPlaying && this.position < this.duration) {
        this.position += 500; // Incrementa 500ms a cada update
        this.notifyStatusUpdate();
      } else if (this.position >= this.duration) {
        this.isPlaying = false;
        this.position = this.duration;
        this.stopPositionUpdate();
        this.notifyStatusUpdate();
      }
    }, 500);
  }

  stopPositionUpdate() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  notifyStatusUpdate() {
    if (this.statusCallback) {
      this.statusCallback({
        isLoaded: true,
        isPlaying: this.isPlaying,
        positionMillis: this.position,
        durationMillis: this.duration,
        volume: this.volume,
      });
    }
  }

  getStatus() {
    return {
      isLoaded: true,
      isPlaying: this.isPlaying,
      positionMillis: this.position,
      durationMillis: this.duration,
      volume: this.volume,
    };
  }
}

export default AudioSimulator;