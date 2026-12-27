# Arquitetura e direção visual

## Arquitetura
- Site estático de uma página servido por `python3 -m http.server` na porta 3000.
- `index.html` contém a estrutura semântica e o conteúdo editorial.
- `styles.css` concentra tokens de marca, layout responsivo, estados de interação e animações.
- app.js controla entradas por IntersectionObserver, modal de detalhes e pequenos efeitos de movimento.
- `public/manus-routes.json` declara a rota única `/` para o Webdev.
- Não há autenticação, banco de dados, servidor de aplicação ou dados persistentes.

## Design Movement
Editorial culinário contemporâneo: uma landing page que mistura página de revista, caderno de receitas e vitrine digital.

## Core Principles
1. A comida é o foco: imagens grandes, apetitosas e com respiro visual.
2. O conteúdo deve parecer simples de percorrer: blocos curtos, hierarquia clara e CTAs próximos do contexto.
3. A marca combina calma e energia: verde profundo para confiança, pêssego para calor e terracota para apetite.
4. As animações são orgânicas e discretas, como uma página que ganha vida ao ser folheada.

## Color Philosophy
O verde profundo ancora a promessa de leveza e cuidado; os neutros creme e areia evocam papel e cozinha; terracota e pêssego funcionam como sinais de sabor, calor e ação.

## Layout Paradigm
Composição editorial em faixas largas, inspirada em landing pages de produto: cabeçalho discreto, hero dividido entre fotografia e mensagem, blocos de benefícios com imagens grandes, etapas curtas, FAQ em lista e oferta objetiva. A referência orienta o ritmo e o respiro, mas toda copy e imagem continuam sendo da Mente Criativa.

## Signature Elements
- Capa do e-book sobreposta à foto principal do hero.
- Cards fotográficos com cantos moderados para mostrar as categorias sem aparência de painel.
- Alternância de faixas creme, areia e verde para separar descoberta, conteúdo, oferta e rodapé.

## Interaction Philosophy
Cada interação deve orientar, não distrair: hover desloca cards poucos pixels, filtros mudam a seleção com feedback claro e o modal abre para aprofundar uma receita sem tirar a pessoa da página.

## Animation
- Entrada dos blocos por fade-up escalonado ao entrar na viewport.
- Hero com movimento de parallax leve no mouse e ampliação discreta das fotos.
- Imagens ampliam sutilmente no hover; botões têm deslocamento curto e sombra mais presente.
- Respeitar `prefers-reduced-motion` e remover transformações contínuas quando solicitado.

## Typography System
- `DM Sans` para navegação, etiquetas e textos de apoio: legibilidade e ritmo contemporâneo.
- `Fraunces` para títulos: serifada expressiva, acolhedora e com personalidade de livro de receitas.
- Títulos grandes e curtos; textos corridos em colunas estreitas para manter o ritmo confortável.

## Brand Essence
Um e-book de sobremesas mais leves para quem quer cozinhar de verdade, mesmo começando agora — sem técnica intimidadora e sem ingredientes impossíveis.

Personalidade: acolhedora, prática, apetitosa.

## Brand Voice
Frases diretas, calorosas e sensoriais; CTAs convidam em vez de pressionar.
- “Seu doce com leveza, carinho e praticidade.”
- “Escolha uma ideia, separe o básico e deixe o momento acontecer.”

## Wordmark & Logo
Marca composta por um monograma “M” dentro de um quadrado arredondado, acompanhado do nome Mente Criativa e do subtítulo do e-book.

## Signature Brand Color
Verde folha profunda `#244438`, usado como cor proprietária de confiança e contraste.
