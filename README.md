# Site Fisiocenter

Site da **Clínica Fisiocenter**, *Movimento é tratamento*. [preencher: cidade] – MG.

Site estático (HTML + CSS + JavaScript puro, sem build), no mesmo padrão do site da Longevi.

Repositório: https://github.com/fabiotavaress/site-fisiocenter

## Estrutura

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Página única com todas as seções |
| `css/style.css` | Estilos. Cores da marca no topo (`:root`) |
| `js/main.js` | Menu do celular, animações de entrada, carrossel e sombra do cabeçalho |
| `assets/img/` | Logo, emblema, favicon e imagem de compartilhamento |
| `assets/img/equipe/` | Fotos dos fisioterapeutas (rosto quadrado) |
| `assets/img/convenios/` | Logos dos planos de saúde |

Seções, na ordem: capa · tratamentos · avaliações · ortopédica · pilates · como funciona · estrutura · convênios · equipe · contato.

## O que ainda falta preencher

Tudo o que falta está marcado no código como `[preencher: ...]`. Para ver a lista inteira:

```bash
grep -rn "\[preencher" index.html css/style.css
```

### Dados da clínica
- [ ] Cidade (aparece no `<title>`, na capa, no contato e no rodapé)
- [ ] Endereço completo e CEP
- [ ] Número do WhatsApp — hoje está o falso `5531900000000`
- [ ] Horário de atendimento (semana e sábado)
- [ ] Instagram
- [ ] Mapa do Google (Maps → Compartilhar → Incorporar um mapa) na seção de contato
- [ ] Responsável técnico: nome + CREFITO, no rodapé

### Conteúdo
- [ ] Equipe: nome, CREFITO e formação de cada fisioterapeuta
- [ ] Convênios atendidos (um `<li class="plan">` por plano)
- [ ] Avaliações do Google Maps (copiar um `<article class="rv-card">` por avaliação)
- [ ] Pilates: quantos alunos por horário e de quanto em quanto tempo a série é revista
- [ ] Duração da avaliação, na seção "Como funciona"
- [ ] Conferir se a lista de tratamentos bate com o que a clínica realmente oferece

### Identidade visual
- [ ] Logo (`assets/img/logo-fisiocenter.png`, fundo transparente, altura 44px no menu)
- [ ] Emblema branco da capa (`assets/img/emblema-branco.png`)
- [ ] Favicon (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`)
- [ ] Imagem de compartilhamento (`og-image.jpg`, 1200×630)
- [ ] **Cores**: estão como provisórias no `:root` do `style.css` — petróleo `#0f5e6b` e terracota `#e07a46`. Trocar pelos tons exatos da logo. Mudou ali, muda no site inteiro.

### Fotos
Os espaços tracejados com o texto da foto são `<div class="ph" data-ph="...">`. Para colocar a foto de verdade, trocar a `div` por uma `<img>`:

```html
<img src="assets/img/estrutura-recepcao.jpg" alt="Recepção da Fisiocenter" width="800" height="600">
```

- [ ] Atendimento ortopédico
- [ ] Estúdio de pilates
- [ ] Recepção, sala de atendimento, estúdio e equipamentos
- [ ] Rostos da equipe
- [ ] Foto da clínica ou da equipe para o painel da capa (hoje é o emblema)

### Publicação
- [ ] Criar o repositório no GitHub e dar o primeiro `push`
- [ ] Escolher onde hospedar (Cloudflare Pages, como o da Longevi, ou GitHub Pages)
- [ ] Domínio próprio e atualizar as URLs do `<head>` (`canonical` e `og:url`, hoje `fisiocenter.com.br`)

## Ver no computador

```bash
python -m http.server 5501
```

Depois abrir http://localhost:5501

## Detalhes que já estão resolvidos

Coisas que custaram caro nos outros sites e já vieram prontas aqui:

- **Menu do celular cobre a tela toda**: o fundo leitoso do cabeçalho fica num pseudo-elemento, não no próprio cabeçalho. `backdrop-filter` faz o elemento virar a referência de quem é `position: fixed` dentro dele — com ele no `.site-header`, o menu ficava preso na altura da barra.
- **F5 volta para onde você estava**: a posição da rolagem fica guardada no `sessionStorage`. Clicar num link do menu logo depois de abrir a página também conta como "a pessoa se moveu", senão ela era puxada de volta.
- **O `#ancora` some do endereço** depois de rolar até a seção, para o link ficar limpo ao compartilhar.
- **Navegador de dentro do Instagram/Facebook**: a barra do app aparece e some ao rolar e muda a altura da tela, fazendo a capa "pular". A altura fica travada na da abertura da página.
- **Botão flutuante do WhatsApp** só aparece depois de rolar — na capa já tem o botão grande.
- **Avaliações embaralhadas** a cada visita, para nenhuma ficar sempre em último.
- **Quem prefere menos movimento** (`prefers-reduced-motion`) não vê animação nenhuma.
