# Doação de Sangue sem Mitos

Site estático educativo criado para a Atividade Extensionista II de Gabrielle Fernanda de Menezes, do curso de Análise e Desenvolvimento de Sistemas da UNINTER.

O objetivo é esclarecer dúvidas frequentes de familiares, amigos e colegas adultos que podem doar sangue pela primeira vez, usando linguagem simples e informações baseadas em fontes oficiais.

> Este site é educativo. Ele não promete que uma pessoa está apta a doar e não substitui a pré-triagem e a triagem clínica confidencial do hemocentro.

## O que o site contém

- explicação sobre a importância da doação;
- requisitos básicos para tentar doar;
- quiz interativo de mitos e verdades com 7 perguntas e retorno imediato;
- passo a passo da doação;
- exemplos de situações em que é preciso aguardar;
- postos da Fundação Pró-Sangue, com Dante Pazzanese e Clínicas em destaque;
- checklist antes, no dia e depois da doação;
- fontes oficiais e limites do material;
- chamada para o formulário de feedback da comunidade.

O público principal são familiares, amigos e colegas adultos, especialmente potenciais doadores de primeira vez. Quem não está em São Paulo é orientado a procurar o hemocentro da própria cidade.

## Estrutura dos arquivos

```text
site/
├── index.html   # conteúdo e estrutura semântica da página
├── styles.css   # visual, responsividade e acessibilidade
├── script.js    # quiz, checklist e configuração do link de feedback
└── README.md    # este arquivo
```

O projeto usa somente HTML, CSS e JavaScript puro. Não depende de CDN, fontes externas ou imagens externas, por isso pode ser publicado diretamente no GitHub Pages.

## Como abrir localmente

### Opção simples

Abra o arquivo `index.html` no navegador.

### Opção com servidor local

Na pasta `site`, execute um servidor simples. Por exemplo, com Python:

```bash
python3 -m http.server 8000
```

Depois abra no navegador:

```text
http://localhost:8000
```

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

## Como trocar o link do formulário de feedback

O formulário ainda **não** está configurado nesta primeira versão local. Por isso, o botão de feedback aparece desativado e o site informa que o formulário ainda será adicionado.

Quando o formulário real estiver pronto:

1. Abra o arquivo `script.js`.
2. Localize esta linha no início do arquivo:

   ```js
   const FEEDBACK_FORM_URL = "";
   ```

3. Cole a URL pública do formulário entre as aspas. Exemplo fictício:

   ```js
   const FEEDBACK_FORM_URL = "URL_PUBLICA_DO_FORMULARIO";
   ```

4. Salve o arquivo e teste o botão na seção **Feedback da comunidade**.

Ao preencher a URL, o JavaScript ativa o botão automaticamente, faz o formulário abrir em uma nova aba e atualiza o texto de orientação.

O formulário deve perguntar somente sobre a experiência com o site, como clareza, navegação, aprendizado e intenção de procurar um hemocentro ou compartilhar o guia. **Não colete dados de saúde.**

## Acessibilidade

O site foi construído com:

- HTML semântico e títulos em ordem lógica;
- link para pular direto ao conteúdo principal;
- foco visível para navegação por teclado;
- contraste alto e texto legível no celular;
- botões e áreas de toque com tamanho adequado;
- resultado do quiz anunciado com `aria-live`;
- layout responsivo;
- suporte à preferência de redução de movimento;
- ilustrações em SVG com título e descrição quando transmitem informação.

## Fontes oficiais

- Ministério da Saúde — Perguntas frequentes sobre doação de sangue:  
  https://www.gov.br/saude/pt-br/composicao/saes/doacao-de-sangue/faq
- Fundação Pró-Sangue — Requisitos para doação:  
  https://www.portal.prosangue.sp.gov.br/fps/doacao_de_sangue__/requisitos_para_doacao___
- Fundação Pró-Sangue — Onde e como doar:  
  https://www.portal.prosangue.sp.gov.br/fps/doacao_de_sangue__/onde_e_como_doar__

Endereços, horários e agendamento podem mudar, especialmente em feriados. O site orienta confirmar essas informações no canal oficial antes da visita.

## Como publicar depois no GitHub Pages

Esta versão ainda é local e não foi publicada. Quando houver autorização para publicar:

1. Crie um repositório público no GitHub, por exemplo `doacao-de-sangue-sem-mitos`.
2. Envie os arquivos `index.html`, `styles.css`, `script.js` e `README.md` para a raiz do repositório.
3. No GitHub, abra **Settings** do repositório.
4. No menu lateral, abra **Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Selecione a branch principal, normalmente `main`, e a pasta `/ (root)`.
7. Clique em **Save** e aguarde o GitHub informar a URL pública.
8. Abra a URL publicada, teste a navegação no celular e no computador, confira o quiz e clique no botão de feedback.
9. Guarde o link do site e o link do repositório para o relatório e para o vídeo da atividade.

Antes de divulgar, confirme se `FEEDBACK_FORM_URL` já foi preenchido com o formulário real. Sem isso, o botão continuará desativado de propósito.

## Como apresentar o projeto no vídeo

Uma explicação simples pode seguir esta ordem:

1. Apresente seu nome, curso, RU, disciplina e o tema.
2. Explique o problema: muitas pessoas deixam de doar por dúvidas e mitos.
3. Mostre os requisitos básicos e ressalte que o site não promete aptidão.
4. Demonstre uma ou duas perguntas do quiz.
5. Mostre o passo a passo, os postos de coleta e o checklist.
6. Explique como familiares, amigos e colegas foram convidados a navegar e responder ao feedback.
7. Apresente somente resultados reais coletados e feche com aprendizados e limites do projeto.
