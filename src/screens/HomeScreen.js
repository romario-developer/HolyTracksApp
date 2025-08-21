import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { liturgicalData } from '../data/liturgicalData';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [recentSongs, setRecentSongs] = useState([]);
  const [featuredSongs, setFeaturedSongs] = useState([]);

  useEffect(() => {
    // Carregar músicas recentes e em destaque
    const allSongs = [];
    
    // Verificar se liturgicalData existe e tem dados
    if (liturgicalData && typeof liturgicalData === 'object') {
      Object.values(liturgicalData).forEach(category => {
        if (category && category.songs && Array.isArray(category.songs)) {
          category.songs.forEach(song => {
            allSongs.push({ ...song, category: category.name });
          });
        }
      });
    }
    
    // Definir músicas em destaque (primeiras 3)
    setFeaturedSongs(allSongs.slice(0, 3));
    
    // Definir músicas recentes (últimas 3)
    setRecentSongs(allSongs.slice(-3).reverse());
  }, []);

  const handleCategoryPress = (categoryKey) => {
    navigation.navigate('Biblioteca', {
      screen: 'MassMoments',
      params: { category: categoryKey }
    });
  };

  const renderCategoryCard = (categoryKey, category) => (
    <TouchableOpacity
      key={categoryKey}
      style={styles.categoryCard}
      onPress={() => handleCategoryPress(categoryKey)}
    >
      <View style={styles.categoryHeader}>
         <Ionicons name="musical-notes" size={24} color="#8B5CF6" />
         <Text style={styles.categoryTitle}>{category.name}</Text>
       </View>
       <Text style={styles.categoryDescription}>
         {category.songs ? category.songs.length : 0} música{category.songs && category.songs.length !== 1 ? 's' : ''}
       </Text>
       <View style={styles.arrowContainer}>
         <Ionicons name="chevron-forward" size={20} color="#666" />
       </View>
     </TouchableOpacity>
   );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="musical-notes" size={40} color="#8B4513" />
          <Text style={styles.appTitle}>Holy Tracks</Text>
        </View>
        <Text style={styles.subtitle}>Multitracks Católicos para Liturgia</Text>
      </View>

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>Bem-vindo!</Text>
        <Text style={styles.welcomeText}>
          Explore nossa biblioteca de músicas católicas organizadas por tempos litúrgicos 
          e momentos da Santa Missa. Cada música possui múltiplas faixas que você pode 
          controlar individualmente.
        </Text>
      </View>

      {/* Quick Access */}
      <View style={styles.quickAccessSection}>
        <Text style={styles.sectionTitle}>Acesso Rápido</Text>
        
        <TouchableOpacity 
          style={styles.quickAccessCard}
          onPress={() => navigation.navigate('Favoritos')}
        >
          <Ionicons name="heart" size={24} color="#E74C3C" />
          <View style={styles.quickAccessText}>
            <Text style={styles.quickAccessTitle}>Minhas Favoritas</Text>
            <Text style={styles.quickAccessSubtitle}>Acesse suas músicas favoritas</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.quickAccessCard}
          onPress={() => navigation.navigate('Biblioteca')}
        >
          <Ionicons name="library" size={24} color="#3498DB" />
          <View style={styles.quickAccessText}>
            <Text style={styles.quickAccessTitle}>Biblioteca Completa</Text>
            <Text style={styles.quickAccessSubtitle}>Explore todas as músicas</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Liturgical Seasons */}
      {/* Categorias */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categorias</Text>
          {liturgicalData && Object.entries(liturgicalData).map(([key, category]) => 
            renderCategoryCard(key, category)
          )}
        </View>
        
        {/* Músicas em Destaque */}
        {featuredSongs.length > 0 && (
          <View style={styles.featuredSection}>
            <Text style={styles.sectionTitle}>Em Destaque</Text>
            {featuredSongs.map((song, index) => (
              <TouchableOpacity
                key={`featured-${index}`}
                style={styles.songCard}
                onPress={() => navigation.navigate('Player', { song })}
              >
                <View style={styles.songInfo}>
                  <Text style={styles.songTitle}>{song.title}</Text>
                  <Text style={styles.songArtist}>{song.artist}</Text>
                </View>
                <Ionicons name="play-circle" size={32} color="#8B5CF6" />
              </TouchableOpacity>
            ))}
          </View>
        )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Desenvolvido para a comunidade católica
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8B4513',
    marginLeft: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  welcomeSection: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  quickAccessSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  quickAccessCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quickAccessText: {
    flex: 1,
    marginLeft: 15,
  },
  quickAccessTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  quickAccessSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  categoriesSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  featuredSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#8B5CF6',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 10,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  songCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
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
  arrowContainer: {
    alignItems: 'flex-end',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default HomeScreen;