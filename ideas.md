# Brainstorming de Design - InstalWatts Soluções

Abaixo estão três abordagens de design distintas e sofisticadas para o site da **InstalWatts Soluções**.

<response>
<text>
## Abordagem 1: Industrial de Alta Precisão (Modern Industrial & High-Contrast)
* **Design Movement**: Industrial Minimalista Moderno. Inspirado em interfaces de engenharia de alta precisão, focado em passar extrema segurança, competência técnica e robustez.
* **Core Principles**: 
  1. Rigor Técnico: Alinhamentos geométricos claros e linhas finas estruturadas.
  2. Segurança Visível: Uso de elementos que remetem a conformidade com normas (NBR 5410).
  3. Foco em Conversão: Botões de ação (CTA) extremamente visíveis e diretos.
* **Color Philosophy**: Fundo escuro profundo ou cinza industrial muito limpo, contrastando com o Amarelo Elétrico (#FFD700) e Azul Navy Escuro (#0a1628). O amarelo traz energia e atenção, enquanto o azul marinho escuro ancora a seriedade e o profissionalismo.
* **Layout Paradigm**: Layout assimétrico com grids técnicos estruturados, utilizando divisores de linha sutis (border-border) e seções bem demarcadas que simulam um painel de controle elétrico de alta tecnologia.
* **Signature Elements**:
  1. Ícones técnicos com detalhes de linhas de grade.
  2. Badges de certificação e conformidade com normas técnicas em destaque.
  3. Efeitos de brilho sutil (glow) em elementos ativos, simulando luzes indicadoras de painéis elétricos.
* **Interaction Philosophy**: Micro-interações rápidas e precisas. Ao passar o mouse nos cards de serviços, eles se elevam ligeiramente e mostram um indicador de "tensão ativa" (um brilho sutil na borda).
* **Animation**: Transições rápidas de 150ms. Entradas com efeitos de "slide-up" suaves e precisos. Botões reduzem ligeiramente de tamanho ao clique (scale-97) para dar feedback tátil imediato.
* **Typography System**: Títulos em fontes Sans-Serif robustas e geométricas (como *Syne* ou *Space Grotesk* via Google Fonts) com peso bem carregado (bold/extrabold), e corpo de texto em uma fonte altamente legível e técnica (como *Plus Jakarta Sans* ou *JetBrains Mono* para pequenos detalhes técnicos).
</text>
<probability>0.08</probability>
</response>

<response>
<text>
## Abordagem 2: Neo-Brutalist Energético (Neo-Brutalism & High Energy)
* **Design Movement**: Neo-Brutalisme Tecnológico. Uma abordagem jovem, marcante e extremamente confiante, ideal para se destacar completamente da concorrência tradicional de eletricistas.
* **Core Principles**:
  1. Presença Forte: Cores sólidas, sombras pretas rígidas e bordas grossas.
  2. Clareza Sem Filtros: Informações diretas ao ponto, sem rodeios ou jargões corporativos excessivos.
  3. Conexão Local: Enfoque forte na identidade de Itaquera e Zona Leste, gerando identificação imediata.
* **Color Philosophy**: Contraste agressivo usando Amarelo Sol (#FBBF24), Preto Puro (#000000) e Branco Neve (#FFFFFF). Uso de acentos em azul ciano para contrastar com o amarelo.
* **Layout Paradigm**: Layout em blocos geométricos bem definidos com bordas grossas pretas (`border-4 border-black`) e sombras deslocadas sem desfoque (`shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`).
* **Signature Elements**:
  1. Ilustrações em estilo cartoon/vetor marcante com traços pretos grossos.
  2. Botões flutuantes que parecem "clicáveis" fisicamente tridimensionais (estilo neo-brutalista).
  3. Selos redondos rotativos ("Atendimento 24h", "Zona Leste").
* **Interaction Philosophy**: Interações lúdicas e de alto contraste. Ao passar o mouse nos botões, eles se deslocam para a posição da sombra, simulando um clique real.
* **Animation**: Animações expressivas e ligeiramente mais lentas (250ms) com curvas de easing acentuadas (`cubic-bezier(0.175, 0.885, 0.32, 1.275)` para efeito de "bounce").
* **Typography System**: Títulos em fontes display extremamente pesadas e condensadas (como *Impact* ou *Archivo Black*), e corpo de texto em *Inter* com excelente espaçamento.
</text>
<probability>0.05</probability>
</response>

<response>
<text>
## Abordagem 3: Minimalismo Premium Sustentável (Eco-Tech & Premium Minimal)
* **Design Movement**: Clean Tech / Minimalismo Premium. Focado em eficiência energética, modernidade e sustentabilidade (energia solar, automação residencial, iluminação LED inteligente).
* **Core Principles**:
  1. Sofisticação e Tecnologia: Foco em automação residencial e soluções inteligentes de energia.
  2. Sustentabilidade Prática: Destaque para economia de energia e redução de custos na conta de luz.
  3. Confiança Executiva: Voltado para clientes residenciais de alto padrão e comércios exigentes.
* **Color Philosophy**: Tons de verde floresta suave, cinza claro minimalista, branco e toques sutis de amarelo ouro para iluminação. Passa uma sensação de limpeza, tecnologia verde e modernidade.
* **Layout Paradigm**: Uso abundante de espaço em branco (whitespace), imagens grandes de alta definição com cantos arredondados generosos e transições suaves de degradê.
* **Signature Elements**:
  1. Gráficos minimalistas mostrando economia de energia.
  2. Fotos ambientadas de casas inteligentes com iluminação aconchegante.
  3. Linha do tempo interativa explicando o processo de atendimento transparente.
* **Interaction Philosophy**: Interações extremamente fluidas, quase invisíveis. Elementos surgem suavemente com efeito de fade-in e desfoque à medida que o usuário rola a página.
* **Animation**: Transições lentas e elegantes (400ms a 600ms) com easing suave (`cubic-bezier(0.25, 1, 0.5, 1)`).
* **Typography System**: Títulos em fontes Serif modernas e elegantes (como *Playfair Display* ou *Cinzel*), combinadas com corpo de texto em *Plus Jakarta Sans* fino e espaçado.
</text>
<probability>0.07</probability>
</response>

---

## Decisão de Design

Escolhi a **Abordagem 1: Industrial de Alta Precisão (Modern Industrial & High-Contrast)**. 
* **Por quê?** Serviços elétricos exigem, acima de tudo, **segurança e precisão técnica**. Um site com design escuro de alta tecnologia, contrastando azul marinho profundo com amarelo elétrico, passa imediatamente a sensação de um serviço extremamente profissional, regulamentado (normas NBR) e seguro. Além disso, as micro-interações de "tensão ativa" (brilhos sutis) e badges técnicos se encaixam perfeitamente no nome da marca **InstalWatts Soluções**.
