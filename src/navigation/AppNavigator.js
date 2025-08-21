import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

// Screens
import HomeScreen from '../screens/HomeScreen';
import LiturgicalSeasonsScreen from '../screens/LiturgicalSeasonsScreen';
import MassMomentsScreen from '../screens/MassMomentsScreen';
import SongListScreen from '../screens/SongListScreen';
import PlayerScreen from '../screens/PlayerScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import DownloadsScreen from '../screens/DownloadsScreen';
import PlaylistsScreen from '../screens/PlaylistsScreen';
import PlaylistDetailScreen from '../screens/PlaylistDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigator para as telas de navegação hierárquica
function MainStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#8B4513',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="LiturgicalSeasons" 
        component={LiturgicalSeasonsScreen} 
        options={{ title: 'Tempos Litúrgicos' }}
      />
      <Stack.Screen 
        name="MassMoments" 
        component={MassMomentsScreen} 
        options={{ title: 'Momentos da Missa' }}
      />
      <Stack.Screen 
        name="SongList" 
        component={SongListScreen} 
        options={{ title: 'Músicas' }}
      />
      <Stack.Screen 
        name="Player" 
        component={PlayerScreen} 
        options={{ title: 'Player' }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator para Playlists
function PlaylistsStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#8B4513',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="PlaylistsList" 
        component={PlaylistsScreen} 
        options={{ title: 'Playlists' }}
      />
      <Stack.Screen 
        name="PlaylistDetail" 
        component={PlaylistDetailScreen} 
        options={{ title: 'Detalhes da Playlist' }}
      />
      <Stack.Screen 
        name="Player" 
        component={PlayerScreen} 
        options={{ title: 'Player' }}
      />
    </Stack.Navigator>
  );
}

// Tab Navigator principal
function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Biblioteca') {
              iconName = focused ? 'library' : 'library-outline';
            } else if (route.name === 'Favoritos') {
              iconName = focused ? 'heart' : 'heart-outline';
            } else if (route.name === 'Downloads') {
              iconName = focused ? 'download' : 'download-outline';
            } else if (route.name === 'Playlists') {
              iconName = focused ? 'list' : 'list-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#8B4513',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
        <Tab.Screen name="Biblioteca" component={MainStackNavigator} options={{ title: 'Biblioteca' }} />
        <Tab.Screen name="Favoritos" component={FavoritesScreen} options={{ title: 'Favoritos' }} />
        <Tab.Screen 
          name="Downloads" 
          component={DownloadsScreen}
          options={{
            title: 'Downloads',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="download" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="Playlists" 
          component={PlaylistsStackNavigator}
          options={{
            title: 'Playlists',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;