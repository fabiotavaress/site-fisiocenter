# Site Fisiocenter

Site da **Fisiocenter**, clínica de fisioterapia em **Ipatinga – MG**, fundada em agosto de 1999.

Site estático (HTML + CSS + JavaScript puro, sem build), no mesmo padrão do site da Longevi.

- Repositório: https://github.com/fabiotavaress/site-fisiocenter
- Site atual (a ser substituído): https://fisiocenteripatinga.com.br (WordPress 5.2.21)

## Estrutura

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Página única com todas as seções |
| `css/style.css` | Estilos. Cores da marca no topo (`:root`) |
| `js/main.js` | Menu do celular, animações de entrada, carrossel e sombra do cabeçalho |
| `assets/img/` | Logo, favicons, fachada e fotos dos serviços |
| `assets/img/convenios/` | Os 21 logos dos planos de saúde |

Seções, na ordem: capa · tratamentos · RPG · escoliose · a clínica · convênios · contato.

## Dados da clínica (já no site)

| | |
| --- | --- |
| Endereço | R. Divinópolis, 25 — Centro, Ipatinga – MG |
| Telefone | (31) 3821-3554 |
| WhatsApp | (31) 98823-2913 |
| E-mail | contato@fisiocenteripatinga.com.br |
| Horário | Segunda a sexta, 07:30–11:30 e 13:30–19:30 |
| Registro | RE 1198/MG |
| Fundação | Agosto de 1999 · sede própria desde agosto de 2009 |

**Fisioterapeutas**: Drª Celine de Pinho Tavares (CREFITO 4/27529) e Drª Fernanda Teixeira de Souza Drumond (CREFITO 4/150787F).

**Serviços**: RPG · Ortopedia e Traumatologia · Hidroterapia · Pilates · Exercícios científicos para escoliose.

Tudo isso veio do site antigo (páginas Home, Sobre, Serviços, Convênios e Contato) — nada foi inventado.

## Linguagem visual

A Fisiocenter segue **os mesmos padrões** dos sites da Longevi e do Recanto da Lagoa
(HTML/CSS/JS puro sem build, tokens no `:root`, botões em caixa alta, rótulo com filete,
`reveal` com `--d`, estados `is-scrolled` / `is-visible` / `at-footer`, WhatsApp flutuante
que some no rodapé, rodapé com a assinatura do desenvolvedor), mas **a arte é própria** —
não é cópia de nenhum dos dois.

O ponto de partida é o que a fisioterapia faz: devolver **amplitude de movimento**.
Daí saem os dois motivos que só existem aqui:

| Motivo | O que é | Onde aparece |
|---|---|---|
| **Arco** | Um traço curvo **aberto**, em três passadas deslocadas entre si — o rastro de um movimento, não um círculo fechado | Canto superior direito da capa |
| **Escala** | Quatro barras curtas de altura crescente, como uma régua de ganho de amplitude | Antes de cada rótulo de seção; em tamanho grande, com máscara diagonal, no fundo da seção escura |

Outras escolhas que diferenciam:

- **Capa alinhada à esquerda** em coluna única, com uma faixa panorâmica da clínica encostada na base (a Longevi divide a tela em duas; o Loteamento centraliza tudo sobre uma foto).
- **Caixinhas com filete lima na lateral** em vez de medalha quadrada com ícone.
- **Serifada (Cormorant) reservada** para a frase institucional e os nomes da equipe.

## Cores

Tiradas da própria logo, com o conta-gotas:

| Variável | Valor | Onde |
| --- | --- | --- |
| `--verde` | `#009269` | verde do "Fisio" — títulos destacados, ícones |
| `--lima` | `#a9dd76` | verde do "Center" — apoio, em fundo escuro |
| `--verde-600` | `#00805c` | fundo de botão com texto branco |
| `--verde-700` | `#00714f` | link e texto verde em fundo claro |
| `--lima-700` | `#4e7d2b` | o lima escurecido, para texto em fundo claro |

Os tons `-600`/`-700` existem porque o verde da logo, puro, tem contraste 3,95:1 sobre branco — passa para título grande, não para texto pequeno. Botão, link e rótulo usam os escurecidos, que passam em AA.

## De onde vêm as fotos

As duas da fachada (`fachada-capa.jpg` e `fachada.jpg`) são da própria clínica,
tiradas do site antigo. Não substituir.

As cinco dos cartões de tratamento vieram do **Pexels** (pexels.com), em 2026-12-23,
recortadas em 16:10 e salvas a 880x550:

| arquivo | foto no Pexels |
|---|---|
| `servico-rpg.jpg` | 5793794 |
| `servico-ortopedia.jpg` | 4506169 |
| `servico-hidroterapia.jpg` | 7222573 |
| `servico-pilates.jpg` | 36833355 |
| `servico-escoliose.jpg` | 20860590 |
| `rpg-1.jpg` | 20860579 |
| `fundo-servicos.jpg` | 29807423 |
| `fundo-escoliose.jpg` | 5794053 |
| `fundo-capa.jpg` | 20860622 |

As `fundo-*.jpg` são fundo de seção, não ilustração: entram desfocadas
em 24px com um véu por cima, então estão em 1800x1000 e não maiores. Acima
disso o arquivo pesa mais sem mudar nada na tela, porque o desfoque apaga o
detalhe que a resolução extra traria. Vieram em retrato do Pexels e foram
recortadas em paisagem pelo terço superior.

Toda seção que recebe `fundo-*.jpg` precisa de `overflow: hidden`. O `::before`
usa `inset: -60px` para o desfoque não deixar borda clara na beirada, e sem o
recorte essa sobra aparece como mancha fora da seção. `.section-deep` já tem;
`.section-cream` não tem, e foi assim que a foto de tratamentos vazou para o
pé da capa.

A licença do Pexels permite uso comercial e não exige crédito. Duas regras dela
valem para este site: não dá para insinuar que as pessoas das fotos endossam a
clínica, e por isso nenhum texto alternativo diz que a cena foi feita "na
Fisiocenter"; e as fotos não podem virar marca ou logotipo.

O raio-X da seção de escoliose (`escoliose-raiox.jpg`) não veio do Pexels, que
só tem radiografias de tórax. Veio do **Wikimedia Commons**, do arquivo
`Escoliograma.jpg`, que é **domínio público** e é um escoliograma de verdade:
radiografia de coluna inteira com a curva em S visível. Original 3004x5180,
recortado em quadrado de 1100x1100 na altura do tórax e da lombar, que é onde
a curva aparece. Domínio público não exige crédito.

A `rpg-1.jpg` substituiu uma ilustração de postura antes/depois por fotografia
de alongamento postural assistido. O jaleco da profissional tem um bordado
pequeno de outra clínica, ilegível no tamanho em que a foto é exibida.

O ideal, quando a clínica puder, é fotografar as salas, os aparelhos e a piscina
de verdade. Foto de banco resolve a nitidez, mas é cena de outra clínica.

## O que ainda falta

### Confirmar com a clínica
- [ ] **Horário**: o site antigo diz `07:30–11:30 / 13:30–19:30`, mas a porta da clínica (foto da fachada) diz `7:30 às 12:00 / 13:30 às 19:30`. O site novo está com a versão do site. Qual vale?
- [ ] **Atende sábado?** O site antigo só falava de segunda a sexta.
- [ ] **Drª Sílvia Miranda Sousa Fófano**, cofundadora, não aparecia na lista de fisioterapeutas do site antigo. Ela ainda atende? Se sim, falta o CREFITO e a formação.
- [ ] **Amil** e **Promédico** tinham logo no site antigo mas não estavam na lista escrita de convênios. Estão valendo?
- [ ] **Metasita** ou **Metazita**? O texto do site dizia "Metasita"; o arquivo do logo, "METAZITA".
- [ ] **Hidroterapia**: a piscina é da clínica ou de parceiro?
- [ ] Responsável técnico (nome + CREFITO) no rodapé — exigido pelo COFFITO na publicidade de clínicas. Hoje o rodapé só traz o RE 1198/MG.

### Imagens
- [ ] **Fotos dos serviços**: as cinco que vieram do site antigo parecem de banco de imagens, não da clínica. Fotos reais do atendimento valeriam muito mais.
- [ ] **Fotos das fisioterapeutas** para a seção "A clínica" (o site antigo não tinha nenhuma).
- [ ] **`og-image.jpg`** (1200×630): é a imagem que aparece quando alguém compartilha o link no WhatsApp. Ainda não existe.
- [ ] A foto da fachada é de 2014 e está um pouco escura. Uma nova deixaria a capa bem melhor.

### Conteúdo que pode entrar
- [ ] **Avaliações do Google**: o CSS (`.rv*`) e o JavaScript do carrossel já estão prontos e testados, só sem a seção no HTML. Para trazer de volta, pegar o bloco `<section class="section reviews" id="avaliacoes">` do primeiro commit (`git show b826855:index.html`).
- [ ] **Notícias / blog**: o site antigo tinha 10 artigos sobre postura, hérnia de disco, osteoporose etc. Nada disso foi trazido. Se for para manter, vale decidir entre recriar as páginas ou deixar só no Instagram.

### Publicação
- [ ] Primeiro `push` para o GitHub
- [ ] Escolher a hospedagem (Cloudflare Pages, como o da Longevi, ou GitHub Pages)
- [ ] Apontar o domínio `fisiocenteripatinga.com.br` para a nova hospedagem

## O que foi deixado de fora de propósito

O site antigo tinha texto de exemplo do tema que nunca foi trocado — "Professional surgeries", "Pet vaccinations" e parágrafos em latim (*Vestibulum commodo volutpat...*) na página de Serviços. Isso não veio.

## Ver no computador

```bash
python -m http.server 5501
```

Depois abrir http://localhost:5501

## Detalhes que já estão resolvidos

Coisas que custaram caro e já vieram prontas:

- **Menu do celular cobre a tela toda**: o fundo leitoso do cabeçalho fica num pseudo-elemento, não no próprio cabeçalho. `backdrop-filter` faz o elemento virar a referência de quem é `position: fixed` dentro dele — com ele no `.site-header`, o menu ficava preso na altura da barra.
- **F5 volta para onde você estava**: a posição da rolagem fica guardada no `sessionStorage`. Clicar num link do menu logo depois de abrir a página também conta como "a pessoa se moveu", senão ela era puxada de volta.
- **O `#ancora` some do endereço** depois de rolar até a seção, para o link ficar limpo ao compartilhar.
- **Navegador de dentro do Instagram/Facebook**: a barra do app aparece e some ao rolar e muda a altura da tela, fazendo a capa "pular". A altura fica travada na da abertura da página.
- **Botão flutuante do WhatsApp** só aparece depois de rolar — na capa já tem o botão grande.
- **Dados da clínica em `schema.org`** no `<head>` (endereço, telefone, horário), que é o que o Google lê para mostrar a clínica na busca e no mapa.
- **Quem prefere menos movimento** (`prefers-reduced-motion`) não vê animação nenhuma.
