# LinkHub

Central de links pessoal, responsiva e personalizável.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Sobre o projeto

Projeto pessoal de portfólio desenvolvido com HTML, CSS e JavaScript puro, sem necessidade de instalação de dependências ou compilação.

Reunir redes sociais em uma única página e explorar manipulação do DOM, persistência local e APIs do navegador.

## Funcionalidades

- Links para Instagram, WhatsApp, GitHub e LinkedIn
- Tema claro e escuro com preferência salva
- Contador local de cliques
- Compartilhamento nativo ou cópia do endereço
- QR Code do endereço atual
- Interface responsiva para computadores e dispositivos móveis.

## Demonstração

<!-- Após publicar, substitua SEU_USUARIO pelo seu usuário e remova os marcadores deste comentário.
[Acessar o projeto](https://SEU_USUARIO.github.io/linkhub/)
-->

A demonstração online poderá ser acessada pelo GitHub Pages após a publicação.

## Tecnologias e conceitos

- HTML5 — estrutura da interface.
- CSS3 — estilização e responsividade.
- JavaScript — lógica e interações.
- Conceitos aplicados: DOM, eventos, LocalStorage, Web Share API e Clipboard API.

## Estrutura do projeto

```text
linkhub/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── .editorconfig
├── .nojekyll
└── README.md
```

## Como executar localmente

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Execute o comando abaixo no terminal (requer Python instalado) ou utilize a extensão Live Server.

```bash
python -m http.server 8000
```

Acesse [http://localhost:8000](http://localhost:8000).

## Publicação no GitHub Pages

Envie os arquivos para a raiz de um repositório e configure **Settings → Pages → Deploy from a branch → main → / (root)**. Mantenha o arquivo `.nojekyll` na raiz.

## Observações e limitações

Personalize o array `links` em `js/app.js` e as informações de perfil em `index.html`. O QR Code usa o serviço externo QRServer; o endereço da página é enviado ao serviço quando solicitado. O contador não representa acessos globais: os dados são armazenados no navegador.

## Autor

**Rahuan Rebello** — projeto pessoal de portfólio em Engenharia da Computação.
