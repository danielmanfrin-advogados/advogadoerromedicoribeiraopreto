# Plano de implementação

## Escopo e arquitetura

Criar um site estático multipágina em português para informação local sobre casos de alegado erro médico em Ribeirão Preto, com conteúdo cuidadoso para pacientes e profissionais da saúde. O projeto usa HTML/CSS/JavaScript puros, sem framework, dependências ou backend. Cada rota será um arquivo HTML real em `index.html` dentro da pasta correspondente; o HTML conterá todo o texto, metadados e JSON-LD. `config.js` centraliza os canais de contato configuráveis, `tracker.js` atualiza os links e registra cliques e visualizações anônimas no endpoint Google Apps Script informado. `build.js`, `package.json` e `vercel.json` seguem a regra final do briefing: saída estática em `dist/`, sem dependências. Não haverá formulário, venda ou transmissão de dados de interessados a terceiros; os botões de contato são apresentados de modo informativo e direcionam diretamente ao canal configurado. O site oficial de Daniel Manfrin foi consultado em 01/12/2026: a página de contato publica Av. Pres. Castelo Branco n. 1240, Ribeirão Preto - SP, CEP 14096-560, e telefone/WhatsApp (16) 99323-4658; artigo sobre erro médico identifica o autor como advogado especialista em Direito à Saúde, OAB/SP 215.246. O site usa exatamente essa especialidade e não amplia a alegação para “especialista em erro médico”. O link oficial permanece visível. A adaptação contra venda/repasse de leads continua preservada.

## Estrutura

- `index.html`: página inicial e apresentação informativa.
- `servicos/{orientacao-a-pacientes,defesa-de-medicos,processos-etico-profissionais}/index.html`: três páginas de serviço informativas.
- `bairros/{centro,jardim-botanico,nova-alianca,vila-tiberio,bonfim-paulista,campos-eliseos}/index.html`: páginas locais com conteúdo próprio, sem alegações sobre características do bairro.
- `sobre/index.html`, `perguntas-frequentes/index.html`, `politica-de-privacidade/index.html`: páginas institucionais.
- `style.css`, `tracker.js`, `config.js`, `favicon.svg`, `sitemap.xml`, `robots.txt`, `llms.txt`: recursos compartilhados e SEO.
- `img/`: cinco fotografias editoriais ilustrativas em JPG, geradas sem marcas ou textos.
- `apps-script/Code.gs`: código de registro fornecido no briefing.
- `build.js`, `package.json`, `vercel.json`: compilação estática sem dependências.
- `manus-routes.json`, `dev-server.js`: declaração das rotas e servidor local de preview.
- `LEIA-ME.txt`: instruções de configuração, publicação e privacidade.

## Design

Referência: visual acolhedor e arredondado do briefing, reinterpretado como editorial jurídico-médico sóbrio. Fundo creme, superfícies claras, azul profundo `#173A56` e variações misturadas com preto/branco; fotografias realistas de contexto documental, sem rostos destacados, logotipos ou dados legíveis. Navegação em pílula, hero amplo com imagem, cartões de cantos arredondados, chamadas em linguagem neutra, responsividade mobile-first e foco visível. Tipografia Fira Sans com alternativas de sistema. O contraste do azul escuro com branco excede o nível AA.

## Restrições de conteúdo e conformidade

Usar linguagem informativa, sem induzir litígio ou contratação, sem chamadas comerciais como “peça orçamento”, “garanta seus direitos” ou “ganhe a causa”, sem resultados, prazos, descontos, honorários, depoimentos ou credenciais não comprovados. Não tratar todo resultado clínico desfavorável como erro. A possibilidade de atuação para pacientes e profissionais deve ser condicionada à análise do caso e de conflito de interesses. Não solicitar nem registrar dados de saúde em formulários. Informar que questões jurídicas dependem dos fatos e documentos e que a página não substitui consulta individual. A cartilha oficial da OAB de 22/07/2024 explica que links de contato e WhatsApp podem ser utilizados em caráter informativo, sem captação de clientela; por isso, o projeto evita venda/transferência de leads e mantém o contato direto com o canal do advogado. Referências principais: Provimento CFOAB 205/2021, https://eticaedisciplina.oab.org.br/assets/docs/Provimento%20n.%20205.2021%20-%20Publicidade.pdf ; cartilha OAB, https://www.oab.org.br/noticia/62451/cartilha-oferece-esclarecimentos-e-diretrizes-eticas-sobre-publicidade-para-advogados ; site indicado pelo usuário, https://www.danielmanfrin.adv.br .