# Portfólio Pessoal – Gabriel Fernandes

Portfólio pessoal desenvolvido com HTML e CSS, com JavaScript para impressão, como atividade prática da Unidade Curricular **LIMA – Linguagem de Marcação** do curso de Desenvolvimento de Sistemas.

O site apresenta a trajetória, os interesses e os projetos de Gabriel Fernandes em uma interface moderna, responsiva e com navegação organizada.

## Link do portfólio

- Repositório do projeto: https://github.com/gabrielfernandes2009/portifolio-lima

Esse endereço abre os arquivos do projeto. Para divulgar o site como uma página pública, publique-o em um serviço de hospedagem e substitua ou complemente este link com a URL publicada.

## Sobre o projeto

Este portfólio funciona como uma vitrine profissional e acadêmica. Ele reúne uma apresentação pessoal, projetos publicados, habilidades técnicas, áreas de interesse e links para redes profissionais.

### Objetivo

- Apresentar projetos e competências em desenvolvimento web.
- Demonstrar conhecimentos de estruturação semântica com HTML.
- Aplicar estilização, responsividade e efeitos visuais com CSS.
- Criar uma experiência clara e adaptável a diferentes tamanhos de tela.

**Público-alvo:** recrutadores, empresas, colegas e pessoas interessadas nos projetos e na trajetória do autor.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript para abrir a janela de impressão do navegador.

## Funcionalidades e seções

- Cabeçalho com navegação por âncoras.
- Carrossel com apresentação e habilidades.
- Seção **Sobre mim**, com trajetória e interesses.
- Carrossel de projetos com Estrela de Belém e Incluir.
- Seção **Habilidades**, com HTML, CSS, Flexbox e aprendizado contínuo.
- Seção **Conexões e redes**.
- Botão para imprimir ou salvar o portfólio em PDF.
- Rodapé com identificação do portfólio.
- Layout responsivo para computadores, tablets e celulares.

## Como imprimir ou salvar em PDF

O botão chama o recurso de impressão do navegador. Na janela que abrir, escolha **Salvar como PDF** para gerar o arquivo.

No HTML, o botão tem um identificador usado pelo JavaScript:

```html
<button id="print-portfolio" type="button">
    Imprimir / Salvar em PDF
</button>
```

No arquivo `js/portfolio.js`, o JavaScript encontra o botão e registra a ação de clique:

```js
const printButton = document.getElementById("print-portfolio");

if (!(printButton instanceof HTMLButtonElement)) {
    throw new Error("Botão de impressão não encontrado.");
}

printButton.addEventListener("click", () => window.print());
```

No CSS, `@page` define o papel A4 e as margens; `@media print` aplica a versão para impressão e oculta elementos interativos, como o botão e os controles dos carrosséis.

## Recursos aplicados

### Estrutura HTML

- Uso de elementos semânticos, como `header`, `nav`, `main`, `section`, `article` e `footer`.
- Uso de atributos de acessibilidade, como `aria-label` e `aria-hidden`.
- Navegação interna por meio de identificadores e links.
- Uso de `target="_blank"` para abrir links externos em outra aba. O atributo `rel="noopener noreferrer"` aumenta a segurança: `noopener` impede que a página aberta controle a página original por `window.opener`, e `noreferrer` evita enviar o endereço da página original como referência.

### Estilização CSS

- Seletores de elemento, classe, ID, agrupados e avançados, incluindo pseudo-classes e combinadores.
- Variáveis CSS para definir uma paleta consistente.
- Cores em formatos hexadecimal, `rgb()`, `rgba()` e `currentColor`.
- Gradientes no banner, nos botões e no rodapé; múltiplos backgrounds no banner.
- Layout com Flexbox, Grid e design responsivo.
- CSS Columns na biografia com `column-count` e `column-gap`.
- Carrossel de projetos controlado por botões de opção HTML e seletores CSS, sem JavaScript.
- Transições no menu, nos botões e nos cards de projetos.
- Transformações 2D com `translate()`, `scale()` e `rotate()`.
- Animação do cavalo: deslocamento de ida e volta no banner e movimento alternado das pernas em `images/cavalo.svg`.
- Fonte local configurada com `@font-face`.
- `border-image` no card especial do projeto Incluir.
- Estilos de impressão com `@page` e `@media print`; o botão chama `window.print()`.
- Estados de foco visível para melhorar a acessibilidade.
- Media queries para larguras menores que 760 px e 440 px.
- Respeito a `prefers-reduced-motion` nos efeitos gerais; a caminhada do cavalo permanece ativa conforme solicitado.

## O que é Flexbox?

**Flexbox** (ou *Flexible Box Layout*) é um modelo de CSS para organizar e alinhar elementos em uma direção por vez: em linha ou em coluna. Ele facilita a distribuição dos itens e a adaptação do layout a diferentes larguras de tela.

Para ativá-lo, use `display: flex` no elemento que contém os itens. Algumas propriedades comuns são:

- `flex-direction`: define se os itens ficam em linha (`row`) ou coluna (`column`).
- `justify-content`: distribui os itens ao longo do eixo principal.
- `align-items`: alinha os itens no eixo cruzado.
- `gap`: define o espaço entre os itens.
- `flex-wrap`: permite que os itens quebrem para outra linha quando falta espaço.

No portfólio, Flexbox organiza, por exemplo, os links do menu, o conteúdo dos destaques, as tags de habilidades e os botões de redes sociais. Um exemplo usado no menu:

```css
.nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
}
```

Nesse exemplo, `display: flex` ativa o layout; `align-items` alinha os itens verticalmente; `justify-content` coloca espaço entre eles; e `gap` define a distância mínima entre os itens.

## Estrutura de arquivos

```text
portifolio lima/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── portfolio.js
└── images/
    ├── cavalo.svg
    ├── estrela-de-belem.svg
    ├── incluir.png
    └── foto gabriel.jpg
```

## Como executar

Não é necessária instalação de dependências.

1. Faça o download ou clone este repositório.
2. Acesse a pasta `portifolio lima`.
3. Abra o arquivo `index.html` no navegador.

Também é possível executar o projeto com a extensão **Live Server** do VS Code.

```text
cd "portifolio lima"
code .
```

Em seguida, abra `index.html` e use o Live Server.

## Comandos aprendidos

> Os comandos abaixo ajudam a navegar pelo projeto, abrir o projeto no VS Code e publicar alterações no GitHub.

| Comando | Finalidade |
|---|---|
| `cd "portifolio lima"` | Acessa a pasta do projeto no terminal. |
| `code .` | Abre a pasta atual no VS Code. |
| `git clone <url-do-repositorio>` | Copia o repositório remoto para o computador. |
| `git status` | Exibe os arquivos modificados e o estado do repositório. |
| `git add .` | Adiciona todas as alterações à área de preparação. |
| `git commit -m "Descrição da alteração"` | Salva uma nova versão das alterações no repositório local. |
| `git push` | Envia os commits locais para o GitHub. |
| `git pull` | Atualiza o projeto local com as alterações do repositório remoto. |

## Projeto em destaque

### Estrela de Belém

Portal de conteúdo católico com orações, liturgia diária, conteúdos sobre santos e notícias da Igreja.

- Demonstração: https://estrela-de-belem.netlify.app

## Como funciona o carrossel de projetos

O carrossel usa HTML e CSS, sem JavaScript:

1. Cada projeto fica em um `<article class="project-slide">` dentro de `.project-carousel-track`.
2. Um `<input type="radio">` representa cada projeto. Todos usam o mesmo atributo `name` para permitir selecionar apenas um.
3. Um `<label>` com `for` correspondente a cada `id` funciona como controle clicável.
4. No CSS, o seletor `:checked` move a faixa para exibir o projeto selecionado; `transition` suaviza a mudança.

Para adicionar outro projeto, crie um novo radio com um `id` exclusivo, adicione um `<article>` com o conteúdo e uma label ligada ao mesmo `id`. Como a faixa atual tem dois slides, atualize também a largura da faixa, o tamanho de cada slide e o seletor CSS que define o deslocamento. Mantenha os IDs únicos e ajuste a regra de deslocamento conforme a posição do novo slide.

## Responsividade

O projeto possui breakpoints para adaptar o conteúdo a diferentes dispositivos:

- Telas menores que 760 px.
- Telas menores que 440 px.
- Preferência de movimento reduzido do usuário.

## Identidade visual

A identidade visual utiliza fundo azul escuro, superfícies em tons de azul, texto claro e ciano como cor de destaque. O contraste, o espaçamento, os cards e a hierarquia tipográfica foram organizados para facilitar a leitura e a navegação.

## Possíveis melhorias

- Substituir o link genérico do LinkedIn pelo perfil correto.
- Confirmar os links das redes sociais e adicionar uma forma de contato, se desejado.
- Completar a descrição e incluir um link para o projeto Incluir, quando disponível.
- Preparar o wireframe e o planejamento do conteúdo, caso ainda não tenham sido entregues.

## Autor

**Gabriel Fernandes**

- GitHub: https://github.com/gabrielfernandes200
- LinkedIn: https://www.linkedin.com/
- Instagram: https://www.instagram.com/gafernandes123

> Os links acima devem ser substituídos pelos perfis pessoais correspondentes caso ainda sejam provisórios.

## Contexto acadêmico

- Curso: Desenvolvimento de Sistemas
- Unidade Curricular: LIMA – Linguagem de Marcação
- Modalidade: Projeto Integrador baseado em Competências (MSEP)
