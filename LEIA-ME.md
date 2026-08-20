# Template de demonstração — Imobiliária

Site completo e funcional para apresentar a imobiliárias e corretores.
Sem backend, sem build, sem dependência externa além da fonte do Google.

```
template-imobiliaria/
├── index.html    → estrutura, estilo e funcionamento (não precisa mexer)
├── dados.js      → TUDO que você personaliza fica aqui
└── LEIA-ME.md    → este arquivo
```

---

## 1. Como executar

**Opção rápida:** dê dois cliques no `index.html`. Abre direto no navegador.

**Opção recomendada** (evita qualquer bloqueio do navegador com arquivos locais):
abra o terminal na pasta e rode um servidor local.

```bash
npx serve .
```

Depois acesse o endereço que aparecer, normalmente `http://localhost:3000`.

---

## 2. Onde alterar nome, logo e cores

Tudo em **`dados.js`**, no bloco `CONFIG` do topo. Não há nome de empresa
espalhado pelo HTML — muda em um lugar só e o site inteiro acompanha,
inclusive o título da aba, a descrição para o Google e os dados estruturados.

```js
const CONFIG = {
  nome: "SUA IMOBILIÁRIA",   // cabeçalho, rodapé e título da aba
  sigla: "SI",                // as 2 letras dentro do círculo do logo
  cidade: "Sua Cidade",
  uf: "UF",
  creci: "CRECI 00000-J",
  ...
};
```

### Logo

O logo padrão é um círculo com as iniciais (`sigla`). Para usar a imagem real
do cliente, no `index.html` troque as duas ocorrências de:

```html
<span class="logo-marca" data-sigla></span>
```

por:

```html
<img src="logo.png" alt="Logo da imobiliária" style="width:42px;height:42px;border-radius:50%">
```

(uma está no cabeçalho, outra no rodapé) e coloque o `logo.png` na mesma pasta.

### Cores

Ainda em `dados.js`, dentro de `CONFIG.cores`. São só três e o site todo se
ajusta:

```js
cores: {
  tinta: "#16130f",   // texto e seções escuras
  creme: "#faf8f4",   // fundo claro
  latao: "#a37e4c",   // acento: rótulos, detalhes, destaques
}
```

> Se trocar por cores muito claras, confira o contraste do texto. O acento
> `latao` tem uma versão escurecida no CSS (`--latao-texto`) usada nos rótulos
> pequenos justamente para não falhar em acessibilidade.

---

## 3. Onde cadastrar e remover imóveis

Em **`dados.js`**, no array `IMOVEIS`. Para adicionar, copie um bloco inteiro
entre `{` e `},` e mude os valores. Para remover, apague o bloco.

```js
{
  codigo: "AP1042",          // aparece no card e vai na mensagem do WhatsApp
  finalidade: "venda",       // "venda" ou "aluguel"
  tipo: "apartamento",       // apartamento | casa | terreno | comercial
  cena: "apartamento",       // desenho gerado: apartamento | casa | terreno | comercial
  titulo: "Apartamento alto com varanda gourmet",
  bairro: "Jardim Europa",
  ruaAproximada: "Rua das Acácias",
  preco: 545000,             // só o número, sem R$ nem ponto
  condominio: 480,           // opcional
  iptu: 1180,                // opcional
  quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 92,
  destaque: true,            // true = aparece primeiro na vitrine
  descricao: "...",
  comodidades: ["Varanda gourmet", "Portaria 24h"],
},
```

**O que se atualiza sozinho** quando você mexe nessa lista: a busca por cidade
e bairro, a seção "Encontre imóveis por região", a contagem de resultados, as
faixas de preço e o total exibido na seção Sobre. Não há nada para sincronizar
na mão.

### Colocando fotos reais

Hoje cada imóvel recebe uma ilustração gerada automaticamente — proposital,
para deixar claro que a foto real do cliente entra ali e para o site carregar
instantaneamente.

Para usar fotos de verdade, adicione um campo `fotos` no imóvel:

```js
fotos: ["fotos/ap1042-1.jpg", "fotos/ap1042-2.jpg"],
```

e no `index.html`, dentro da função `cardHTML`, troque `${cena(...)}` por uma
tag `<img>` apontando para `im.fotos[0]`. Use sempre a mesma proporção de
imagem (4:3) — proporção consistente é o que separa vitrine profissional de
amadora.

---

## 4. Como alterar o WhatsApp

Em `dados.js`, uma linha só:

```js
whatsapp: "5500000000000",   // 55 + DDD + número, sem espaço, traço ou parêntese
```

Exemplo real: para `(95) 99123-4567`, use `"5595991234567"`.

Isso atualiza de uma vez os 6 pontos de contato do site: botão do cabeçalho,
menu mobile, seção de proprietários, lista de contato, rodapé e botão
flutuante — além do formulário, que monta a mensagem e abre o WhatsApp.

Dentro de um imóvel, a mensagem sai automaticamente como:

> Olá! Vi o imóvel **AP1042** no site e gostaria de mais informações.

O botão flutuante também passa a citar o código enquanto o imóvel está aberto,
e volta à mensagem geral quando o visitante fecha.

O telefone fixo é separado, porque ele vira link de ligação no celular:

```js
telefoneExibicao: "(00) 0000-0000",   // o que aparece na tela
telefoneLink: "+550000000000",        // o que o celular disca
```

---

## 5. Como publicar de graça no Vercel

**Pelo terminal** (mais direto):

1. Abra o terminal na pasta `template-imobiliaria`.
2. Rode:

```bash
npx vercel
```

3. Na primeira vez ele pede login — abre o navegador, você entra com GitHub,
   Google ou e-mail.
4. Aceite as opções padrão apertando Enter.
5. Ele devolve um link tipo `https://nome-do-projeto.vercel.app`.
6. Para gerar o endereço definitivo de produção:

```bash
npx vercel --prod
```

**Pelo GitHub** (se preferir interface): suba a pasta para um repositório,
entre em vercel.com, clique em *Add New → Project*, importe o repositório e
confirme. Cada `git push` republica sozinho.

> Nenhuma configuração é necessária: é um site estático, o Vercel reconhece
> automaticamente.

---

## Seções que se montam sozinhas a partir de `IMOVEIS`

Nenhuma destas precisa de manutenção manual — todas leem o array de imóveis:

- **Categorias** — agrupa por tipo (apartamento, casa, terreno, comercial) e
  conta quantos há de cada. Clicar filtra a vitrine.
- **Imóvel em destaque** — escolhe automaticamente o mais caro entre os
  marcados com `destaque: true`. Se nenhum estiver marcado, a seção some
  inteira em vez de exibir um bloco vazio.
- **Regiões** — os quatro bairros com mais imóveis.
- **Contador da seção Sobre** — anima até o total real de imóveis cadastrados.
  Só números reais são animados: não há estatística inventada de vendas,
  clientes ou anos de mercado.

## O que já está pronto

- Busca funcional por finalidade, tipo, cidade, bairro, quartos e faixa de
  preço, com as faixas mudando conforme venda ou aluguel. No celular os filtros
  ficam recolhidos atrás de um botão, para a vitrine não ser empurrada para
  longe da dobra
- Ordenação por destaque, preço e área, com contagem de resultados e estado
  vazio tratado
- Favoritos salvos no navegador (`localStorage`), com contador no cabeçalho e
  filtro "só favoritos" — sem necessidade de login
- Página de detalhe com galeria, ficha técnica, comodidades, mapa e endereço
  aproximado, com link próprio (`#imovel/AP1042`) que pode ser compartilhado e
  funciona com o botão voltar do navegador
- Galeria navegável por miniatura, por arraste no celular e pelas setas do
  teclado
- Parallax discreto no topo e revelação suave das seções ao rolar, ambos
  desligados quando o sistema pede menos movimento
- Menu mobile, cabeçalho que solidifica ao rolar, microinterações nos cards e
  no botão de favoritar
- SEO local: title, meta description, Open Graph, hierarquia de títulos e
  dados estruturados `RealEstateAgent`
- Acessibilidade: contraste verificado, foco visível, navegação por teclado,
  `Esc` fecha o detalhe, rótulos em todos os campos e botões

## Avisos

**É uma demonstração.** Imóveis, valores, endereços e contatos são fictícios.
A barra no topo diz isso ao visitante — mantenha-a enquanto o site for usado
como demonstração e remova ao publicar a versão real do cliente.

**CRECI é obrigatório.** A Lei 6.530/78 exige o número em material de
divulgação. Ele já aparece no cabeçalho e no rodapé; preencha com o registro
real antes de publicar.

**Dados estruturados dos imóveis ficaram de fora de propósito.** O site declara
a imobiliária (`RealEstateAgent`) para o Google, mas não os anúncios
individuais — publicar preços fictícios como dados estruturados seria informar
o Google errado. Ao entrar com imóveis reais, vale adicionar o schema de cada
anúncio.

**Política de privacidade.** O link no rodapé é um espaço reservado. Como o
formulário coleta nome e telefone, a LGPD exige informar quais dados são
coletados e como são usados.
