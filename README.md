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
3. Cada jogador abre o link dele **uma vez** no aparelho onde vai usar a ficha. Pronto: a ficha fica conectada à mesa.

O link do mestre já leva o código da mesa. **Não compartilhe o código fora do grupo**: quem tem o código consegue ler e alterar os dados da mesa.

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
| `admin.html` | Página de diagnóstico (só para o desenvolvedor) |
| `texts.json` | Textos completos das regras usados pela ficha do Derikk |
| `*.webmanifest`, `*-192.png`, `*-512.png` | Nome e ícones de cada app instalável |
| `sw.js` | Faz os apps funcionarem offline |

## Sincronização (Firebase)

Os dados da mesa ficam no Firebase Realtime Database, projeto **mesa-pathfinder**, no plano gratuito. As regras do banco liberam só o caminho das mesas:

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "mesas": { "$sala": { ".read": true, ".write": true } },
    "diag": { "$k": { ".read": true, ".write": true } }
  }
}
```

O caminho `diag` guarda os registros de erro dos aparelhos (veja Diagnóstico abaixo).

Sem internet, as fichas continuam funcionando no aparelho e sincronizam quando a conexão volta.

## Diagnóstico (desenvolvedor)

https://1gor4august0.github.io/rpg/admin.html mostra os registros de erro de todas as fichas e da tela do mestre, de qualquer mesa, e as ações do mestre no combate (quem foi aberto, iniciativa mudada, dano e cura). Não aparece em nenhum menu. Os registros têm só mensagens de erro e o modelo do aparelho, nada da ficha.

## Avisos

- Os nomes de magias, talentos e características estão traduzidos para o português. As regras e os números foram conferidos no Player Core e no [Archives of Nethys](https://2e.aonprd.com/).
- A ficha do 7 ainda é provisória.
