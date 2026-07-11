# Pedreiro Pro — Brainstorm de Design

## Abordagem 1: "Industrial Craft"
**Introdução:** Aesthetic inspirado em estúdios de arquitetura japoneses, com linhas geométricas fortes, concreto aparente digitalizado e uma paleta de cinzas frios contrastando com um azul aço profundo. Transmite solidez e precisão técnica.
**Probabilidade:** 0.06

## Abordagem 2: "Confiça & Solidez"
**Introdução:** Design limpo e quente, focado em transmitir confiança pessoal. Branco predominante, azul profundo como cor de confiança (inspirado em construção civil moderna), tipografia robusta e humanista. Espaços amplos que respiram, com toques de concreto texturizado.
**Probabilidade:** 0.08

## Abordagem 3: "Urban Build"
**Introdução:** Visual urbano contemporâneo com blocos assimétricos, fotografia em preto-e-branco com acentos azuis, e uma sensação de projeto em andamento. Mais ousado e editorial.
**Probabilidade:** 0.04

---

## Abordagem Escolhida: "Confiça & Solidez"

### Design Movement
Minimalismo Construtivo — inspirado em empresas de engenharia premium e escritórios de arquitetura contemporânea. O foco é transmitir que o trabalho artesanal do pedreiro tem a mesma qualidade de uma construtora de alto padrão.

### Core Principles
1. **Clareza absoluta** — Cada elemento comunica uma informação específica sem ruído visual.
2. **Espaço como valor** — O espaço em branco não é vazio; é prova de organização e método.
3. **Confiança visual** — Cores sóbrias e tipografia robusta transmitem seriedade e compromisso.
4. **Conversão direta** — O caminho até o WhatsApp é sempre visível e convidativo.

### Color Philosophy
- **Branco puro (#FFFFFF)** como base — transmite limpeza, organização e transparência.
- **Cinza grafite (#374151)** para textos — legibilidade máxima, profissionalismo sem frieza.
- **Azul profundo (#1E40AF / #1E3A8A)** para CTAs e destaques — cor universal de confiança, estabilidade e profissionalismo na construção civil.
- **Cinza claro (#F3F4F6)** para fundos de seções alternadas — cria ritmo visual sem peso.
- **Azul claro (#DBEAFE)** para elementos de destaque sutil — acento fresco que quebra a monotonia.

### Layout Paradigm
Layout vertical com seções generosas e respiráveis. As seções alternam entre fundo branco e cinza muito claro para criar ritmo. Grid de 12 colunas com containers de max-width 1200px. Cards de serviços em grid responsivo (3 cols desktop, 2 tablet, 1 mobile). Hero com imagem de fundo full-width e overlay escuro sutil para garantir contraste.

### Signature Elements
1. **Divisor angular sutil** — Linhas finas horizontais em cinza claro separando seções, criando um ritmo visual de "camadas de construção".
2. **Cards com borda superior azul** — Cada card de serviço tem uma fina borda azul no topo (3px), criando uma assinatura visual de marca.
3. **Botão WhatsApp flutuante** — Botão circular fixo no canto inferior direito, sempre visível, pulsando sutilmente.

### Interaction Philosophy
Interações sutis que reforçam a sensação de qualidade: hovers suaves com translação mínima nos cards, botões que escurecem progressivamente, transições de 200ms. Nada deve parecer barato ou apressado.

### Animation
- Fade-in suave ao entrar no viewport (opacity 0 → 1, translate-y 4 → 0)
- Hover nos cards: elevação sutil (translateY -4px) com sombra aumentada
- Botões: scale(0.97) no active com transição de 160ms
- WhatsApp flutuante: pulso suave a cada 3 segundos

### Typography System
- **Display/Headings:** "Montserrat" — Bold (700) e SemiBold (600). Geométrica, moderna, transmite firmeza.
- **Body:** "Open Sans" — Regular (400) e Medium (500). Extremamente legível, profissional.
- Hierarquia: H1 2.5rem bold, H2 2rem semibold, H3 1.25rem semibold, Body 1rem regular.

### Brand Essence
**Posicionamento:** O profissional da construção que trabalha com a mesma seriedade de uma construtora de grande porte — para quem valoriza qualidade sem burocracia.
**Personalidade:** Confiável, Meticuloso, Acessível.

### Brand Voice
- Headlines diretas e assertivas, sem floreios. Falam de resultado, não de processo.
- CTAs conversacionais e acolhedores, não agressivos.
- Microcopy que transmite transparência e compromisso.
- **Exemplo H1:** "Construção e Reformas com Qualidade e Confiança"
- **Exemplo CTA:** "Solicitar Orçamento pelo WhatsApp"

### Wordmark & Logo
Logotipo gráfico: símbolo abstrato de tijolo/construção em forma de bloco geométrico empilhado, em azul profundo. Sem texto no logo — apenas o ícone. Usado como favicon e no header ao lado do nome.

### Signature Brand Color
**Azul Construção #1E3A8A** — Um azul escuro e profundo que é imediatamente associado a engenharia, planejamento e confiabilidade. Diferencia-se do azul corporativo padrão por ser mais escuro e "pesado", transmitindo solidez.
