# Mesa de Pathfinder 2e

Fichas interativas dos personagens e tela do mestre para a nossa campanha de **Pathfinder 2e (remaster)**. Tudo funciona no navegador e pode ser instalado como app no celular. As fichas ficam sincronizadas ao vivo com a tela do mestre.

## Links

| Quem | Personagem | Link |
|---|---|---|
| Igor | Derikk Tremere, mago humano | https://1gor4august0.github.io/rpg/ |
| Namorada | Lizzie, feiticeira do fogo | https://1gor4august0.github.io/rpg/lizzie.html |
| Amigo | 7, bárbaro vampiro | https://1gor4august0.github.io/rpg/sete.html |
| Mestre | Tela do mestre | https://1gor4august0.github.io/rpg/mestre.html |

## Primeiro acesso (entrar na mesa)

1. O mestre abre a tela do mestre e vai em **Config › Links para os jogadores**.
2. Ele toca em **Enviar link** ao lado de cada jogador e manda o link pelo WhatsApp.
3. Cada jogador abre o link dele **uma vez** no aparelho onde vai usar a ficha e entra com a conta Google em **Mais › Mesa online › Entrar com Google**.
4. Quando todos tiverem entrado, o mestre fecha a entrada em **Config › Jogadores e contas**. Daí em diante, o link sozinho não dá acesso a ninguém novo.

## Contas e segurança

- Todo mundo entra com a própria conta Google. Sem entrar, a ficha funciona só no aparelho, sem sincronizar.
- **Mestre:** a primeira conta que conecta a tela do mestre numa mesa vira a dona dela. Só a dona mexe no combate, nos monstros e nas notas.
- **Jogadores:** a primeira conta que abre uma ficha na mesa fica ligada a ela. Ninguém mais altera aquela ficha.
- Em **Config › Jogadores e contas**, o mestre vê quem entrou, fecha ou abre a entrada, **libera** uma ficha (quando o jogador troca de conta) e **remove** alguém da mesa.
- **Administrador** (o Igor) lê e altera tudo, em qualquer mesa, e não fica preso a nenhuma ficha. Admins são cadastrados no banco em `admins`.

## Instalar como app

- **Android (Chrome):** abra o link, toque no menu ⋮ e depois em **Instalar app** (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** abra o link, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

Cada personagem tem o próprio ícone, então dá para instalar mais de um no mesmo aparelho.

## Usar a ficha em mais de um aparelho

Abra o mesmo link da mesa no outro aparelho (celular, notebook). A ficha vem da nuvem e fica igual nos dois. Quando os dois mudam ao mesmo tempo, vale a mudança mais recente.

Se algo sumir, dá para voltar a versão anterior em **Mais › Mesa online › Recuperar a ficha**.

## O que cada tela faz

**Fichas dos jogadores**
- Atributos, perícias, salvamentos, CA e PV calculados automaticamente, incluindo condições.
- Aba **Turno**: mostra as ações disponíveis (◆), conta as ações e reações e avisa quando é a sua vez.
- Magias com o texto completo traduzido, espaços por dia, truques e magias de foco.
- Itens e dinheiro, com Volume, armas, armaduras e escudos. Cada um tem uma prévia antes de adicionar e cartões explicando as características.
- Subir de nível com os talentos e as escolhas de cada classe.
- Anotações e diário.

**Tela do mestre**
- Iniciativa e turnos: todo mundo vê de quem é a vez.
- Monstros do bestiário e criador de criaturas e NPCs pelas tabelas do GM Core.
- Dar dano, cura, condições, itens e dinheiro para os jogadores direto pela tela.
- Histórico da sessão e aviso quando um jogador fica offline.

O app **não rola dados**: cada um rola os seus e usa os números da ficha.

## Atualizar o site (para o Igor)

1. Extraia o zip com os arquivos novos.
2. Vá em https://github.com/1gor4august0/rpg/upload/main e arraste **os arquivos soltos** (não o zip).
3. Clique em **Commit changes**.
4. Espere 1 ou 2 minutos para o GitHub Pages publicar.

Os apps buscam a versão nova sempre que abrem com internet. Se alguém ainda vir a versão antiga, é só fechar o app e abrir de novo.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Ficha do Derikk |
| `lizzie.html` | Ficha da Lizzie (toda em português, fonte Lexend) |
| `sete.html` | Ficha do 7 |
| `mestre.html` | Tela do mestre |
| `admin.html` | Página do administrador: mesas, contas e registros de erro |
| `fb-app.js`, `fb-auth.js` | Login do Google (Firebase Authentication, licença Apache 2.0) |
| `regras-firebase.json` | Regras do banco (cópia para referência) |
| `texts.json` | Textos completos das regras usados pela ficha do Derikk |
| `*.webmanifest`, `*-192.png`, `*-512.png` | Nome e ícones de cada app instalável |
| `sw.js` | Faz os apps funcionarem offline |

## Sincronização (Firebase)

Os dados ficam no Firebase Realtime Database, projeto **mesa-pathfinder**, no plano gratuito, e o login usa o Firebase Authentication (provedor Google). As regras do banco estão em `regras-firebase.json`. Resumo:

- `mesas/<código>`: só a dona da mesa e quem entrou nela leem. Cada jogador escreve só na própria ficha; o mestre escreve em tudo da mesa dele.
- `mesas/<código>/acesso`: quem entrou, a conta ligada a cada ficha, quem foi removido e se a entrada está aberta.
- `diag`: registros de erro. Qualquer aparelho envia; só admin lê.
- `admins`: lista de administradores. Só admin altera.

Sem internet, as fichas continuam funcionando no aparelho e sincronizam quando a conexão volta.

## Administração (desenvolvedor)

https://1gor4august0.github.io/rpg/admin.html (só para admins, não aparece em nenhum menu):

- **Mesas:** todas as mesas do banco, quem é o mestre, quem entrou, a conta de cada ficha. Dá para abrir qualquer mesa como mestre, liberar o mestre e apagar mesas.
- **Diagnóstico:** registros de erro de todos os aparelhos e as ações do mestre no combate. Os registros têm só mensagens de erro e o modelo do aparelho, nada da ficha.
- **Admins:** quem é administrador.

Mesas de teste continuam funcionando do mesmo jeito: são mesas normais que o mestre marca como teste, e nelas a ficha usa uma cópia.

## Avisos

- Os nomes de magias, talentos e características estão traduzidos para o português. As regras e os números foram conferidos no Player Core e no [Archives of Nethys](https://2e.aonprd.com/).
- A ficha do 7 ainda é provisória.
