// Tempos Litúrgicos da Igreja Católica
export const liturgicalSeasons = [
  {
    id: 'advento',
    name: 'Advento',
    description: 'Tempo de preparação para o Natal',
    color: '#6B46C1',
    icon: 'star-outline'
  },
  {
    id: 'natal',
    name: 'Natal',
    description: 'Celebração do nascimento de Jesus',
    color: '#DC2626',
    icon: 'gift-outline'
  },
  {
    id: 'quaresma',
    name: 'Quaresma',
    description: 'Tempo de penitência e preparação para a Páscoa',
    color: '#7C2D12',
    icon: 'leaf-outline'
  },
  {
    id: 'pascoa',
    name: 'Páscoa',
    description: 'Celebração da ressurreição de Jesus',
    color: '#FBBF24',
    icon: 'sunny-outline'
  },
  {
    id: 'tempo-comum',
    name: 'Tempo Comum',
    description: 'Período ordinário do ano litúrgico',
    color: '#059669',
    icon: 'calendar-outline'
  }
];

// Momentos da Santa Missa
export const MASS_MOMENTS = {
  ENTRANCE: {
    id: 'entrance',
    name: 'Entrada',
    description: 'Canto de abertura da celebração',
    order: 1
  },
  PENITENTIAL_ACT: {
    id: 'penitential_act',
    name: 'Ato Penitencial',
    description: 'Momento de arrependimento e perdão',
    order: 2
  },
  GLORIA: {
    id: 'gloria',
    name: 'Glória',
    description: 'Hino de louvor a Deus',
    order: 3
  },
  GOSPEL_ACCLAMATION: {
    id: 'gospel_acclamation',
    name: 'Aclamação ao Evangelho',
    description: 'Aleluia ou aclamação antes do Evangelho',
    order: 4
  },
  OFFERTORY: {
    id: 'offertory',
    name: 'Ofertório',
    description: 'Apresentação dos dons',
    order: 5
  },
  SANCTUS: {
    id: 'sanctus',
    name: 'Santo',
    description: 'Canto do Santo, Santo, Santo',
    order: 6
  },
  COMMUNION: {
    id: 'communion',
    name: 'Comunhão',
    description: 'Canto durante a distribuição da Eucaristia',
    order: 7
  },
  FINAL: {
    id: 'final',
    name: 'Final',
    description: 'Canto de encerramento da celebração',
    order: 8
  }
};

// Exemplo de músicas com multitracks
export const songs = [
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
        demoUrl: require('../../assets/audio/samples/vem-espirito-santo/vocal.mp3'),
        localUrl: require('../../assets/audio/samples/vem-espirito-santo/vocal.mp3'),
        defaultVolume: 0.9,
        color: '#FF6B6B'
      },
      { 
        id: 'backing', 
        name: 'Backing Vocals', 
        instrument: 'voice',
        audioFile: '../../assets/audio/samples/vem-espirito-santo/backing.mp3',
        demoUrl: require('../../assets/audio/samples/vem-espirito-santo/backing.mp3'),
        localUrl: require('../../assets/audio/samples/vem-espirito-santo/backing.mp3'),
        defaultVolume: 0.7,
        color: '#4ECDC4'
      },
      { 
        id: 'guitar', 
        name: 'Violão', 
        instrument: 'guitar',
        audioFile: 'assets/audio/samples/vem-espirito-santo/guitar.mp3',
        demoUrl: require('../../assets/audio/samples/vem-espirito-santo/guitar.mp3'),
        localUrl: require('../../assets/audio/samples/vem-espirito-santo/guitar.mp3'),
        defaultVolume: 0.8,
        color: '#45B7D1'
      },
      { 
        id: 'bass', 
        name: 'Baixo', 
        instrument: 'bass',
        audioFile: 'assets/audio/samples/vem-espirito-santo/bass.mp3',
        demoUrl: require('../../assets/audio/samples/vem-espirito-santo/bass.mp3'),
        localUrl: require('../../assets/audio/samples/vem-espirito-santo/bass.mp3'),
        defaultVolume: 0.8,
        color: '#96CEB4'
      },
      { 
        id: 'drums', 
        name: 'Bateria', 
        instrument: 'drums',
        audioFile: 'assets/audio/samples/vem-espirito-santo/drums.mp3',
        demoUrl: require('../../assets/audio/samples/vem-espirito-santo/drums.mp3'),
        localUrl: require('../../assets/audio/samples/vem-espirito-santo/drums.mp3'),
        defaultVolume: 0.7,
        color: '#FFEAA7'
      }
    ],
    isFavorite: false
  },
  {
    id: 2,
    title: 'Santo, Santo, Santo',
    artist: 'Ministério Adoração e Vida',
    duration: '3:45',
    liturgicalSeason: 'tempo-comum',
    massMoment: 'santo',
    audioFolder: 'assets/audio/samples/santo-santo-santo/',
    tracks: [
      { 
        id: 'vocal', 
        name: 'Vocal Principal', 
        instrument: 'voice',
        audioFile: 'assets/audio/samples/santo-santo-santo/vocal.mp3',
        defaultVolume: 0.9,
        color: '#FF6B6B'
      },
      { 
        id: 'choir', 
        name: 'Coro', 
        instrument: 'voice',
        audioFile: 'assets/audio/samples/santo-santo-santo/choir.mp3',
        defaultVolume: 0.8,
        color: '#4ECDC4'
      },
      { 
        id: 'piano', 
        name: 'Piano', 
        instrument: 'piano',
        audioFile: 'assets/audio/samples/santo-santo-santo/piano.mp3',
        defaultVolume: 0.7,
        color: '#45B7D1'
      },
      { 
        id: 'strings', 
        name: 'Cordas', 
        instrument: 'strings',
        audioFile: 'assets/audio/samples/santo-santo-santo/strings.mp3',
        defaultVolume: 0.6,
        color: '#96CEB4'
      }
    ],
    isFavorite: true
  },
  {
    id: 3,
    title: 'Pão da Vida',
    artist: 'Padre Marcelo Rossi',
    duration: '5:12',
    liturgicalSeason: 'tempo-comum',
    massMoment: 'comunhao',
    audioFolder: 'assets/audio/samples/pao-da-vida/',
    tracks: [
      { 
        id: 'vocal', 
        name: 'Vocal Principal', 
        instrument: 'voice',
        audioFile: 'assets/audio/samples/pao-da-vida/vocal.mp3',
        defaultVolume: 0.9,
        color: '#FF6B6B'
      },
      { 
        id: 'guitar1', 
        name: 'Violão 1', 
        instrument: 'guitar',
        audioFile: 'assets/audio/samples/pao-da-vida/guitar1.mp3',
        defaultVolume: 0.8,
        color: '#45B7D1'
      },
      { 
        id: 'guitar2', 
        name: 'Violão 2', 
        instrument: 'guitar',
        audioFile: 'assets/audio/samples/pao-da-vida/guitar2.mp3',
        defaultVolume: 0.7,
        color: '#74B9FF'
      },
      { 
        id: 'bass', 
        name: 'Baixo', 
        instrument: 'bass',
        audioFile: 'assets/audio/samples/pao-da-vida/bass.mp3',
        defaultVolume: 0.8,
        color: '#96CEB4'
      },
      { 
        id: 'percussion', 
        name: 'Percussão', 
        instrument: 'percussion',
        audioFile: 'assets/audio/samples/pao-da-vida/percussion.mp3',
        defaultVolume: 0.6,
        color: '#FFEAA7'
      }
    ],
    isFavorite: false
  }
];

// Função para obter músicas por tempo litúrgico
export const getSongsByLiturgicalSeason = (seasonId) => {
  return songs.filter(song => song.liturgicalSeason === seasonId);
};

// Função para obter músicas por momento da missa
export const getSongsByMassMoment = (momentId) => {
  return songs.filter(song => song.massMoment === momentId);
};

// Função para obter músicas por tempo litúrgico e momento da missa
export const getSongsBySeasonAndMoment = (seasonId, momentId) => {
  return songs.filter(song => 
    song.liturgicalSeason === seasonId && song.massMoment === momentId
  );
};