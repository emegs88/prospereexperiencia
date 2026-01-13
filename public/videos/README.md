# Vídeos - Camarote Prospere

## Estrutura de Pastas

```
videos/
├── camarote/          # Vídeos do camarote (tour, apresentação, etc)
├── eventos/           # Vídeos de eventos (shows, jogos, eventos Prospere)
└── README.md          # Este arquivo
```

## Pasta: `camarote/`

Coloque aqui vídeos relacionados ao camarote em si:
- Tour virtual do camarote
- Apresentação do espaço
- Vídeos promocionais do camarote
- Depoimentos sobre o camarote

## Pasta: `eventos/`

Coloque aqui vídeos de eventos específicos:
- Shows realizados
- Jogos do Palmeiras
- Eventos Prospere (Invest Nights, Imóveis Nights, Esportes Nights)
- Eventos corporativos
- Highlights de eventos

## Formatos Recomendados

- **MP4** (H.264) - Mais compatível, recomendado
- **WebM** - Melhor compressão, suportado pela maioria dos navegadores
- **MOV** - Aceito, mas menos eficiente

## Como Usar no Código

```tsx
// Vídeo em uma página
<video 
  controls 
  className="w-full rounded-lg"
  poster="/images/camarote/poster.jpg"
>
  <source src="/videos/camarote/tour-camarote.mp4" type="video/mp4" />
  Seu navegador não suporta o elemento de vídeo.
</video>

// Ou usando componente Next.js Image para poster
import Image from 'next/image';

<div className="relative">
  <Image
    src="/images/camarote/poster.jpg"
    alt="Tour do Camarote"
    width={800}
    height={450}
  />
  <video 
    controls 
    className="absolute inset-0 w-full h-full"
    src="/videos/camarote/tour-camarote.mp4"
  />
</div>
```

## Tamanhos Recomendados

- **Resolução:** 1920x1080 (Full HD) ou 1280x720 (HD)
- **Duração:** Mantenha vídeos promocionais curtos (30s - 2min)
- **Tamanho do arquivo:** Otimize para web (< 50MB recomendado)

## Nomenclatura Sugerida

Use nomes descritivos:
- `tour-camarote-prospere.mp4`
- `apresentacao-camarote.mp4`
- `show-bad-bunny-2026.mp4`
- `jogo-palmeiras-santos-2026.mp4`
- `prospere-invest-night-jan-2026.mp4`

## Notas

- Otimize vídeos para web (comprima sem perder muita qualidade)
- Use codecs modernos (H.264 ou H.265)
- Considere criar versões em diferentes resoluções para melhor performance
- Adicione subtítulos/legendas quando necessário
