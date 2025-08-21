# Arquivos de Áudio - Holy Tracks

Esta pasta contém os arquivos de áudio multitrack para o aplicativo Holy Tracks.

## Estrutura de Pastas

Cada música deve ter sua própria pasta dentro de `samples/` com o seguinte formato:

```
assets/audio/samples/
├── nome-da-musica/
│   ├── vocal.mp3
│   ├── backing.mp3
│   ├── guitar.mp3
│   ├── bass.mp3
│   ├── drums.mp3
│   └── ...
```

## Formatos Suportados

- **MP3**: Recomendado para compatibilidade
- **WAV**: Alta qualidade, mas arquivos maiores
- **M4A**: Suportado pelo Expo AV

## Configuração das Músicas

Para adicionar uma nova música:

1. **Crie uma pasta** com o nome da música (use hífens ao invés de espaços)
2. **Adicione os arquivos de áudio** de cada faixa
3. **Atualize o arquivo** `src/data/liturgicalData.js` com as informações da música:

```javascript
{
  id: 4,
  title: 'Nome da Música',
  artist: 'Nome do Artista',
  duration: '4:32',
  liturgicalSeason: 'tempo-comum',
  massMoment: 'entrada',
  audioFolder: 'assets/audio/samples/nome-da-musica/',
  tracks: [
    {
      id: 'vocal',
      name: 'Vocal Principal',
      instrument: 'voice',
      audioFile: 'assets/audio/samples/nome-da-musica/vocal.mp3',
      defaultVolume: 0.9,
      color: '#FF6B6B'
    },
    // ... outras faixas
  ],
  isFavorite: false
}
```

## Cores das Faixas

Use cores diferentes para cada tipo de instrumento:

- **Vocal**: `#FF6B6B` (vermelho)
- **Backing Vocals**: `#4ECDC4` (turquesa)
- **Violão/Guitarra**: `#45B7D1` (azul)
- **Baixo**: `#96CEB4` (verde)
- **Bateria/Percussão**: `#FFEAA7` (amarelo)
- **Piano**: `#DDA0DD` (roxo claro)
- **Cordas**: `#F4A460` (laranja)

## Exemplo de Músicas Incluídas

Atualmente o projeto inclui estruturas para:

1. **Vem, Espírito Santo** - Música de Páscoa para entrada
2. **Santo, Santo, Santo** - Música do Tempo Comum para o Santo
3. **Pão da Vida** - Música do Tempo Comum para comunhão

## Notas Importantes

- **Qualidade**: Use arquivos de boa qualidade (pelo menos 128 kbps)
- **Sincronização**: Certifique-se de que todas as faixas estão sincronizadas
- **Tamanho**: Considere o tamanho dos arquivos para download e armazenamento
- **Direitos Autorais**: Certifique-se de ter permissão para usar as músicas

## Para Desenvolvedores

Para testar com arquivos reais:

1. Adicione arquivos MP3 nas pastas correspondentes
2. Atualize os caminhos em `liturgicalData.js`
3. Teste no dispositivo (arquivos de áudio não funcionam no simulador web)
4. Use `expo start` e teste no Expo Go ou build nativo

## Próximos Passos

- Implementar download automático de músicas
- Adicionar cache local para modo offline
- Criar sistema de atualização de biblioteca
- Implementar compressão de áudio