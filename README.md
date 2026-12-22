# rpg

Fichas da nossa campanha de Pathfinder 2e (remaster) e a tela do mestre. Roda no navegador, dá para instalar no celular, e a ficha de cada um conversa com a tela do mestre durante a sessão.

- Derikk (Igor): https://1gor4august0.github.io/rpg/
- Lizzie: https://1gor4august0.github.io/rpg/lizzie.html
- 7: https://1gor4august0.github.io/rpg/sete.html
- Mestre: https://1gor4august0.github.io/rpg/mestre.html

O app não rola dado. Cada um rola o seu e usa os números da ficha.

## Entrando na mesa

O mestre manda o link de cada jogador pelo WhatsApp (Config › Links para os jogadores). O jogador abre uma vez no aparelho que vai usar e entra com a conta Google em Mais › Mesa online. Sem conta, a ficha funciona, mas fica só naquele aparelho.

A primeira conta que abre a tela do mestre numa mesa vira dona dela. A primeira conta que abre uma ficha fica com aquela ficha, e ninguém mais mexe nela. Quando todo mundo tiver entrado, o mestre fecha a entrada em Config › Jogadores e contas; dali em diante o link sozinho não serve para ninguém novo. Na mesma tela ele libera uma ficha (se o jogador trocar de conta) ou tira alguém da mesa.

Para usar a ficha no celular e no notebook, é só abrir o link nos dois com a mesma conta. Se os dois mudarem ao mesmo tempo, fica a mudança mais recente; a anterior dá para recuperar em Mais › Mesa online › Recuperar a ficha.

Para instalar: no Android, menu ⋮ › Instalar app. No iPhone, Compartilhar › Adicionar à Tela de Início. Cada personagem tem ícone próprio.

## Atualizando o site

Extraia o zip, abra https://github.com/1gor4august0/rpg/upload/main, arraste os arquivos soltos (não o zip) e faça o commit. O GitHub Pages leva um ou dois minutos. Quem ainda estiver com a versão velha só precisa fechar e abrir o app.

## Arquivos

`index.html`, `lizzie.html` e `sete.html` são as fichas; `mestre.html` é a tela do mestre; `admin.html` é a minha página de administração. `texts.json` tem os textos de regra que a ficha do Derikk usa. `fb-app.js` e `fb-auth.js` são o login do Firebase (licença Apache 2.0). `sw.js` deixa tudo funcionando offline. Os `.webmanifest` e `.png` são os ícones dos apps.

## Firebase

Projeto `mesa-pathfinder`, plano gratuito: Realtime Database para os dados e Authentication (Google) para o login. As regras estão em `regras-firebase.json`. Em resumo, cada mesa só é lida pelo dono e por quem entrou nela, cada jogador só escreve na própria ficha, os registros de erro em `diag` qualquer aparelho envia mas só admin lê, e a lista `admins` só admin altera.

Sem internet a ficha continua funcionando e sincroniza quando a conexão volta.

## Admin

https://1gor4august0.github.io/rpg/admin.html não aparece em nenhum menu e só abre para quem está em `admins`. Mostra todas as mesas (quem é o mestre, quem entrou, de quem é cada ficha), os registros de erro e as ações do mestre no combate de todos os aparelhos, e a lista de admins. Dá para abrir qualquer mesa como mestre. Mesa de teste é uma mesa normal marcada como teste pelo mestre; nela as fichas usam uma cópia.

Os nomes estão em português; regras e números foram conferidos no Player Core e no [Archives of Nethys](https://2e.aonprd.com/). A ficha do 7 ainda é provisória.
