# Imagens do Camarote

## Imagens Disponíveis

Coloque as imagens do camarote nesta pasta com os seguintes nomes:

### 1. Mapa do Camarote
- **Arquivo:** `mapa-camarote.jpg` (ou `.png`)
- **Descrição:** Mapa ou planta do camarote mostrando localização e layout
- **Uso:** Página "O Projeto" - Seção "Galeria do Camarote"

### 2. Ambiente/Torcida
- **Arquivo:** `torcida-camarote.jpg` (ou `.png`)
- **Descrição:** Imagem do ambiente do camarote com torcida ou durante eventos
- **Uso:** Página "O Projeto" - Seção "Galeria do Camarote"

## Formatos Recomendados

- **PNG** - Para imagens com transparência
- **JPG/JPEG** - Para fotos (melhor compressão)
- **WebP** - Formato moderno (melhor compressão)
- **Resolução:** Mínimo 1920x1080 para boa qualidade

## Localização no Código

As imagens são exibidas em:
- `app/projeto/page.tsx` - Seção "Galeria do Camarote"

## Como Usar

As imagens são automaticamente otimizadas pelo Next.js Image component:

```tsx
import Image from 'next/image';

<Image
  src="/images/camarote/mapa-camarote.jpg"
  alt="Mapa do Camarote"
  width={800}
  height={450}
  className="object-cover"
/>
```

## Notas

- Use nomes descritivos e consistentes
- Otimize imagens antes de colocar (reduza tamanho do arquivo)
- Mantenha boa qualidade visual
- Considere criar versões em diferentes tamanhos para performance
