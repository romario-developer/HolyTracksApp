# Holy Tracks - App de Multitracks Católicos

Um aplicativo móvel desenvolvido em React Native/Expo para reprodução de músicas litúrgicas católicas com controles de multitrack individuais.

## 📱 Sobre o App

O Holy Tracks é um aplicativo focado em músicas litúrgicas para a Santa Missa, organizadas por:

- **Tempos Litúrgicos**: Advento, Natal, Quaresma, Páscoa, Tempo Comum
- **Momentos da Missa**: Entrada, Ato Penitencial, Glória, Aclamação ao Evangelho, Ofertório, Santo, Comunhão, Final

## ✨ Funcionalidades

### 🎵 Player Multitrack
- Controle individual de volume para cada instrumento/voz
- Botão de mute para cada faixa
- Controles de reprodução (play, pause, próxima, anterior)
- Barra de progresso da música

### 📚 Biblioteca Organizada
- Navegação por tempos litúrgicos
- Filtros por momentos da missa
- Sistema de busca por título e artista
- Informações detalhadas de cada música

### ❤️ Favoritos
- Sistema de favoritos para músicas preferidas
- Acesso rápido às músicas salvas
- Gerenciamento de lista de favoritos

### 🎨 Interface Moderna
- Design responsivo e intuitivo
- Cores temáticas para cada tempo litúrgico
- Navegação por abas (Home, Biblioteca, Favoritos)
- Experiência de usuário otimizada

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Expo CLI

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd Holy_tracks
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:
```bash
npm start
```

### Executar em diferentes plataformas

- **Web**: `npx expo start --web`
- **Android**: `npx expo start --android`
- **iOS**: `npx expo start --ios`

## 📱 Como Usar

1. **Tela Inicial**: Visão geral do app com acesso rápido aos tempos litúrgicos
2. **Biblioteca**: Navegue pelos tempos litúrgicos → momentos da missa → músicas
3. **Player**: Controle individual de cada faixa da música
4. **Favoritos**: Acesse suas músicas salvas

## 🛠️ Tecnologias Utilizadas

- **React Native** com Expo
- **React Navigation** para navegação
- **Expo AV** para reprodução de áudio
- **Expo SQLite** para armazenamento local
- **Expo Vector Icons** para ícones

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
├── screens/            # Telas do aplicativo
│   ├── HomeScreen.js
│   ├── LiturgicalSeasonsScreen.js
│   ├── MassMomentsScreen.js
│   ├── SongListScreen.js
│   ├── PlayerScreen.js
│   └── FavoritesScreen.js
├── navigation/         # Configuração de navegação
│   └── AppNavigator.js
├── data/              # Dados e configurações
│   └── liturgicalData.js
├── utils/             # Utilitários
└── styles/            # Estilos globais
```

## 🎵 Dados de Exemplo

O app inclui músicas de exemplo para demonstração:
- "Vem, Ó Senhor, Não Tardes Mais" (Advento)
- "Noite Feliz" (Natal)
- "Perdão, Senhor" (Quaresma)
- "Aleluia Pascal" (Páscoa)
- "Santo, Santo, Santo" (Tempo Comum)

## 🔮 Próximos Passos

- Integração com arquivos de áudio reais
- Sistema de download de músicas
- Sincronização com servidor
- Modo offline completo
- Compartilhamento de playlists
- Sistema de usuários

## 📄 Licença

Este projeto foi desenvolvido para a comunidade católica com fins educacionais e litúrgicos.

---

**Desenvolvido com ❤️ para a comunidade católica**