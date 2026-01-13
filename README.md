# Camarote Prospere | Allianz Parque

**Plataforma institucional e interativa do Camarote Prospere**

> Onde grandes negócios encontram grandes experiências.

---

## 📋 Sobre o Projeto

O Camarote Prospere é uma plataforma premium de negócios localizada no Allianz Parque (Setor Leste, 3º andar), com capacidade para 21 lugares e área de 39m². Este projeto integra as três unidades do ecossistema Prospere (Consórcios, Imóveis e Esportes) em uma experiência premium de networking e fechamento de negócios.

## 🎯 Funcionalidades

### Páginas Principais
- **Home**: Hero premium, contadores animados, blocos Prospere
- **O Projeto**: Apresentação institucional completa
- **Agenda 2026**: Calendário interativo com eventos reais (shows e jogos)
- **Página do Evento**: Detalhes completos, preços por setor, reservas
- **Reservar Experiência**: Wizard premium de 5 passos
- **Plano de Monetização**: Simulador interativo de receitas
- **Business Plan**: Visão executiva do projeto
- **Parceiros & Cotas**: Planos de parceria e formulários
- **Prospere Hub**: 3 sub-hubs (Consórcios, Imóveis, Esportes)
- **Convite VIP**: Página pública por link com QR Code e confirmação

### Funcionalidades Especiais
- ✅ Dados reais de shows do Allianz Parque (datas e preços)
- ✅ Jogos do Palmeiras (Paulistão 2026) com datas
- ✅ Preços por setor para shows (meia/inteira)
- ✅ Faixa de preços configurável para jogos
- ✅ QR Code de acesso por convite
- ✅ Wizard de reservas com seleção de serviços
- ✅ Simulador de monetização interativo
- ✅ Calendário com filtros por tipo de evento

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Estilização**: TailwindCSS
- **Componentes UI**: shadcn/ui (Radix UI)
- **Gráficos**: Recharts
- **Calendário**: FullCalendar (estrutura preparada)
- **QR Code**: qrcode.react
- **Ícones**: Lucide React
- **Banco de Dados**: Dados mockados (pronto para Prisma + PostgreSQL)

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

1. **Clone o repositório** (ou navegue até a pasta do projeto)
```bash
cd AllianzParkProspere
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o servidor de desenvolvimento**
```bash
npm run dev
```

4. **Acesse no navegador**
```
http://localhost:3000
```

### Build para Produção

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
AllianzParkProspere/
├── app/                    # Páginas Next.js (App Router)
│   ├── page.tsx           # Home
│   ├── projeto/           # O Projeto
│   ├── agenda/            # Agenda 2026
│   ├── evento/[id]/       # Página do Evento
│   ├── reservas/          # Wizard de Reservas
│   ├── monetizacao/       # Plano de Monetização
│   ├── business-plan/     # Business Plan
│   ├── parceiros/         # Parceiros & Cotas
│   ├── hub/               # Prospere Hub
│   │   ├── consorcios/    # Hub Consórcios
│   │   ├── imoveis/       # Hub Imóveis
│   │   └── esportes/      # Hub Esportes
│   └── invite/[token]/    # Convite VIP
├── components/            # Componentes React
│   ├── ui/               # Componentes UI base (shadcn)
│   ├── navbar.tsx        # Navbar premium
│   ├── footer.tsx        # Footer
│   └── calendar.tsx      # Componente de calendário
├── lib/                  # Utilitários e helpers
│   ├── utils.ts          # Funções utilitárias
│   └── mock-data.ts      # Dados mockados (eventos, convidados, parceiros)
├── types/                # TypeScript types
│   └── index.ts          # Tipos principais
└── public/               # Assets estáticos (logo, imagens)
```

## 📊 Dados Mockados

O projeto usa dados mockados realistas em `lib/mock-data.ts`:

- **Eventos Reais**:
  - Shows: Avenged Sevenfold, My Chemical Romance, Bad Bunny (datas e preços reais)
  - Jogos: Palmeiras (Paulistão 2026) com datas confirmadas
  - Eventos Prospere: Invest/Imóveis/Esportes Nights (mensais)
  - Eventos corporativos

- **Convidados VIP**: Lista de convidados com tags e status

- **Parceiros**: Planos Master/Premium/Apoiador

## 🔄 Como Trocar Mock por Banco Real

### 1. Configurar Prisma

```bash
npm install prisma @prisma/client
npx prisma init
```

### 2. Configurar Schema (exemplo em `prisma/schema.prisma`)

```prisma
model Event {
  id          String   @id @default(cuid())
  type        String
  name        String
  date        DateTime
  time        String
  venue       String?
  capacity    Int
  occupied    Int
  ticketInfo  Json?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Guest {
  id          String   @id @default(cuid())
  name        String
  email       String
  phone       String?
  tags        String[]
  status      String
  inviteToken String?  @unique
  eventId     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### 3. Migrar Dados

- Substituir imports de `mock-data.ts` por chamadas Prisma
- Criar API routes em `app/api/` para CRUD
- Atualizar páginas para usar Server Components ou hooks

### 4. Exemplo de API Route

```typescript
// app/api/events/route.ts
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  const events = await prisma.event.findMany();
  return NextResponse.json(events);
}
```

## 🎨 Identidade Visual

- **Cores**:
  - Preto: `#0B0B0B`
  - Branco: `#FFFFFF`
  - Vermelho: `#D10F1A` (acento)

- **Estilo**: Luxo moderno, minimalista, corporativo, tecnológico
- **Modo**: Escuro por padrão
- **Tipografia**: Inter (Google Fonts)

## 📝 Onde Colocar Logo e Imagens

1. **Logos**: Coloque em `public/logos/`
   - `logo-prospere.svg` (ou .png) - Logo da Prospere
   - `logo-allianz-parque.svg` (ou .png) - Logo do Allianz Parque
2. **Imagens**: Coloque em `public/images/`
3. **Referências**: Use `<Image>` do Next.js para otimização

Exemplo:
```tsx
import Image from 'next/image';

<Image
  src="/logos/logo-prospere.svg"
  alt="Prospere"
  width={150}
  height={50}
/>
```

**Nota**: Atualmente a navbar usa texto como fallback. Quando os logos estiverem disponíveis, substitua o texto na navbar (`components/navbar.tsx`) pelos componentes Image.

## 🔌 Integrações Futuras

### Ticketing
- Integração com APIs de venda de ingressos (Eventim, Ticketmaster)
- Webhook para atualização automática de disponibilidade

### Catering
- Integração com fornecedores de buffet
- Sistema de menu e preferências alimentares

### E-mail/SMS/WhatsApp
- Envio de convites por e-mail (Resend, SendGrid)
- Notificações por SMS (Twilio)
- Envio de convites por WhatsApp (WhatsApp Business API)

### Autenticação
- NextAuth.js para área logada (parceiros, admin)
- Autenticação por e-mail/senha ou OAuth

### Export PDF
- jsPDF + html2canvas para relatórios
- React-PDF para templates complexos

## 🐛 Troubleshooting

### Erro de importação de QR Code
Se houver erro com `qrcode.react`, verifique:
```bash
npm install qrcode.react
```

### Erro de tipagem TypeScript
Execute:
```bash
npm run build
```
Isso mostrará erros de tipo que precisam ser corrigidos.

### Imagens não aparecem
- Verifique se o caminho em `public/` está correto
- Use `<Image>` do Next.js em vez de `<img>`

## 📄 Licença

Projeto privado - Prospere.

## 👥 Contato

Para dúvidas ou suporte, entre em contato com a equipe Prospere.

---

**Desenvolvido com ❤️ para Prospere**
