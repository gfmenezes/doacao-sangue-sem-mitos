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

## Formulário de feedback

O botão da seção **Feedback da comunidade** abre o formulário público:
https://docs.google.com/forms/d/e/1FAIpQLSeJm69SWFJDK1-YvJNKRH9dMNLtrAxY1MjttU2C35tUKFaR3Q/viewform

Ele não exige login ou cadastro e não coleta e-mail automaticamente. As perguntas tratam da experiência com o site, do aprendizado e da intenção de procurar um hemocentro ou compartilhar o guia. **Não colete dados de saúde.**

Para trocar o link no futuro, atualize `FEEDBACK_FORM_URL` no início de `script.js`.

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

## Publicação

- Site: https://gfmenezes.github.io/doacao-sangue-sem-mitos/
- Repositório: https://github.com/gfmenezes/doacao-sangue-sem-mitos
- GitHub Pages: branch `main`, pasta `/ (root)`.

## Como apresentar o projeto no vídeo

Uma explicação simples pode seguir esta ordem:

1. Apresente seu nome, curso, RU, disciplina e o tema.
2. Explique o problema: muitas pessoas deixam de doar por dúvidas e mitos.
3. Mostre os requisitos básicos e ressalte que o site não promete aptidão.
4. Demonstre uma ou duas perguntas do quiz.
5. Mostre o passo a passo, os postos de coleta e o checklist.
6. Explique como familiares, amigos e colegas foram convidados a navegar e responder ao feedback.
7. Apresente somente resultados reais coletados e feche com aprendizados e limites do projeto.
