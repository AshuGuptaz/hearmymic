import type { PageTranslation } from '../../data/types';

/** Português (Brasil): consoles (Xbox, PS5) e guias de solução de problemas. */
export const ptExtra: Record<string, PageTranslation> = {
  'xbox-mic-test': {
    slug: 'teste-de-microfone-xbox',
    nav: 'Teste de microfone no Xbox',
    blurb: 'Teste o microfone do headset no Xbox e resolva problemas no chat em grupo.',
    title: 'Teste de microfone no Xbox: como testar o mic no Xbox One e Series X|S',
    description:
      'Como testar o microfone no Xbox One e no Xbox Series X|S. Teste o headset no computador primeiro, depois confira no chat em grupo e ative o monitoramento do microfone.',
    h1: 'Teste de microfone no Xbox',
    lede: 'Confira se o microfone do seu headset funciona, no console e fora dele. Comece pelo teste rápido abaixo e depois siga os passos no console.',
    introTitle: 'Dois lugares para testar um headset de Xbox',
    intro: [
      'Um headset de Xbox pode falhar em dois lugares: no próprio headset ou nas configurações do console. O teste acima cobre o primeiro. Conecte o mesmo headset a um computador ou celular, faça o teste e, se o medidor se mexer, o microfone está bom e o problema está no console.',
      'O console não tem um botão de teste de microfone, mas há duas verificações confiáveis: iniciar um chat em grupo sozinho e ver se o console ouve você, e usar o monitoramento do microfone para ouvir a própria voz no headset. As duas estão abaixo. Os nomes dos menus mudam um pouco entre as atualizações do sistema, então, se algo estiver diferente, procure a opção mais parecida no mesmo menu.',
    ],
    stepsTitle: 'Como testar o microfone no Xbox',
    steps: [
      {
        title: 'Teste o headset no computador primeiro',
        body: 'Um headset com plugue de 3,5 mm funciona na entrada de headset da maioria dos notebooks, e headsets USB funcionam em qualquer porta USB. Toque em “Testar meu microfone” acima. Se o medidor se mexer, o microfone do headset funciona. Alguns headsets sem fio de Xbox só pareiam com o console, então pule este passo nesses casos.',
      },
      {
        title: 'Conecte e confira todos os botões de mudo',
        body: 'No console, encaixe o plugue do headset até o fim no controle ou conecte o adaptador sem fio. Procure um botão ou chave de mudo no headset e em qualquer controle no cabo. Um microfone mutado no próprio aparelho é o motivo mais comum de ninguém ouvir você.',
      },
      {
        title: 'Inicie um grupo sozinho',
        body: 'Pressione o botão Xbox, abra Grupos e chats e inicie um grupo. Fale normalmente. O indicador ao lado do seu gamertag deve reagir quando o console capta sua voz. Se ele ficar parado, o console não está recebendo áudio do microfone.',
      },
      {
        title: 'Use o monitoramento do microfone para se ouvir',
        body: 'Abra Configurações, depois Geral, depois Volume e saída de áudio, e procure Monitoramento de microfone. Aumente até ouvir a própria voz no headset. Diminua de novo se notar eco.',
      },
      {
        title: 'Confira as configurações de privacidade e chat',
        body: 'Abra Configurações, depois Conta, depois Privacidade e segurança online, e confira se a comunicação por voz não está bloqueada. Em uma conta infantil, um responsável pode precisar liberar o chat de voz.',
      },
    ],
    faqs: [
      {
        q: 'Como testo meu microfone no Xbox One?',
        a: 'Inicie um chat em grupo sozinho e fale. Observe o indicador ao lado do seu gamertag, que reage quando o console ouve você. Você também pode aumentar o Monitoramento de microfone em Configurações, Geral, Volume e saída de áudio, para ouvir a própria voz no headset.',
      },
      {
        q: 'O teste de microfone é igual no Xbox Series X e no Series S?',
        a: 'Sim, os passos são os mesmos no Xbox One, Series X e Series S. O guia do botão Xbox, Grupos e chats e as configurações de áudio existem em todos os modelos, embora alguns nomes tenham mudado entre atualizações.',
      },
      {
        q: 'Por que ninguém me ouve no chat em grupo do Xbox?',
        a: 'Confira primeiro a chave de mudo do headset e depois se o plugue está bem encaixado ou o adaptador sem fio está conectado. Em seguida, veja as configurações de privacidade de comunicação por voz e se a saída de áudio do grupo está indo para o headset. Se continuar falhando, teste o headset em um computador para saber se o problema é o headset ou o console.',
      },
      {
        q: 'Posso usar este site para testar o microfone do Xbox?',
        a: 'Não o console em si. O teste acima funciona em um computador ou celular. Ele verifica um headset conectado a um deles, o que mostra se o headset funciona, mas as configurações do console exigem os passos desta página.',
      },
      {
        q: 'Como me ouço no headset no Xbox?',
        a: 'Aumente o Monitoramento de microfone em Configurações, Geral, Volume e saída de áudio. Ele manda um pouco do seu microfone de volta para os seus ouvidos, para você não gritar com fones fechados. Se ouvir eco, diminua.',
      },
    ],
  },

  'ps5-mic-test': {
    slug: 'teste-de-microfone-ps5',
    nav: 'Teste de microfone no PS5',
    blurb: 'Teste o microfone do headset no PS5 e resolva problemas no chat em grupo.',
    title: 'Teste de microfone no PS5: como testar o mic no PlayStation 5',
    description:
      'Como testar o microfone no PS5. Teste o headset no computador primeiro, depois use a verificação de nível do microfone, o dispositivo de entrada e o status do mic no console.',
    h1: 'Teste de microfone no PS5',
    lede: 'Confira se o microfone do seu headset funciona no PS5, no console e fora dele. Comece pelo teste rápido abaixo e depois siga os passos no console.',
    introTitle: 'Dois lugares para testar o microfone do PS5',
    intro: [
      'O microfone do PS5 pode falhar em dois lugares: no próprio headset ou nas configurações do console. O teste acima cobre o primeiro. Conecte o mesmo headset a um computador ou celular e toque em “Testar meu microfone”. Se o medidor se mexer, o microfone funciona e o problema está no console.',
      'O PS5 também tem uma verificação de nível do microfone nas Configurações, além do botão de mudo no controle DualSense. Os dois estão abaixo. Os nomes dos menus mudam um pouco entre as atualizações do sistema, então, se algo estiver diferente, procure a opção mais parecida no mesmo menu.',
    ],
    stepsTitle: 'Como testar o microfone no PS5',
    steps: [
      {
        title: 'Teste o headset no computador primeiro',
        body: 'Um headset com plugue de 3,5 mm funciona na entrada de headset da maioria dos notebooks, e headsets USB funcionam em qualquer porta USB. Toque em “Testar meu microfone” acima. Alguns headsets sem fio só pareiam com o console, então pule este passo nesses casos.',
      },
      {
        title: 'Confira todos os botões de mudo',
        body: 'Procure uma chave de mudo no headset ou no controle do cabo. No DualSense, o botão de mudo abaixo do touchpad acende em laranja quando o microfone está mutado. Pressione de novo para desativar.',
      },
      {
        title: 'Escolha o dispositivo de entrada certo',
        body: 'Abra Configurações, depois Som, depois Microfone, e confira o dispositivo de entrada. Se quiser usar o headset, deixe-o selecionado no lugar do microfone embutido do controle.',
      },
      {
        title: 'Faça a verificação de nível do microfone',
        body: 'No mesmo menu Microfone, use a opção de ajustar o nível do microfone e fale. Um medidor mostra se o console ouve você. Aumente o nível se o medidor quase não se mexer.',
      },
      {
        title: 'Confira as configurações de privacidade e chat',
        body: 'Abra Configurações, depois Usuários e contas, depois Privacidade, e confira as opções de comunicação. Uma conta infantil pode precisar que um responsável libere o chat de voz.',
      },
    ],
    faqs: [
      {
        q: 'Como testo meu microfone no PS5?',
        a: 'Abra Configurações, depois Som, depois Microfone, e use a opção de nível do microfone. Fale e observe o medidor. Você também pode criar um grupo com um amigo e perguntar se ele ouve você.',
      },
      {
        q: 'Por que ninguém me ouve no PS5?',
        a: 'Confira a chave de mudo do headset e o botão de mudo do controle, que fica laranja quando mutado. Depois, veja se o dispositivo de entrada certo está selecionado em Configurações, Som, Microfone, e se o plugue está bem encaixado no controle.',
      },
      {
        q: 'Posso usar este site para testar o microfone do PS5?',
        a: 'Não o console em si. O teste acima funciona em um computador ou celular. Ele verifica um headset conectado a um deles, o que mostra se o headset funciona. As configurações do console exigem os passos desta página.',
      },
      {
        q: 'Como me ouço no headset do PS5?',
        a: 'Alguns headsets têm sidetone, que manda um pouco da sua voz de volta para os seus ouvidos. Procure uma opção de sidetone ou monitoramento em Configurações, Som, Microfone, ou no aplicativo ou nos botões do próprio headset. Nem todo headset tem esse recurso.',
      },
      {
        q: 'O controle do PS5 tem microfone?',
        a: 'Sim. O DualSense tem um microfone embutido, e um botão abaixo do touchpad o deixa mudo. Um headset conectado pode assumir no lugar dele, então confira o dispositivo de entrada se estiver ouvindo o microfone errado.',
      },
    ],
  },

  'fix/xbox-mic-not-working': {
    slug: 'microfone-xbox-nao-funciona',
    nav: 'Microfone do Xbox não funciona',
    blurb: 'Resolva um microfone de headset no Xbox que ninguém ouve no grupo ou nos jogos.',
    title: 'Microfone do Xbox não funciona? 8 soluções para grupo e jogos',
    description:
      'Microfone do Xbox não funciona? Teste o headset aqui e confira o mudo, a conexão no controle, a privacidade, o mixer de chat e as atualizações do controle no Xbox One e Series X|S.',
    h1: 'Microfone do Xbox não funciona? Veja como resolver',
    lede: 'Teste o headset em um computador ou celular abaixo primeiro. Se o microfone funcionar aqui, o problema é uma configuração do Xbox.',
    introTitle: 'Headset ou console?',
    intro: [
      'Quando ninguém ouve você no Xbox, o headset quase sempre está bom. As causas comuns são uma chave de mudo, um plugue mal encaixado, configurações de privacidade que bloqueiam a voz ou um controle que precisa de atualização. O teste acima mostra de que lado está o problema. Conecte o headset a um computador ou celular e toque em “Testar meu microfone”. Se o medidor se mexer quando você fala, o microfone funciona.',
      'Os passos abaixo valem para Xbox One, Xbox Series X e Xbox Series S. Os nomes dos menus mudam um pouco entre as atualizações, então, se algo estiver diferente, procure a opção mais parecida no mesmo menu. Para uma verificação básica no console, veja o [teste de microfone no Xbox](/xbox-mic-test).',
    ],
    stepsTitle: 'Resolva um microfone que não funciona no Xbox',
    steps: [
      {
        title: 'Teste o headset fora do console',
        body: 'Conecte o headset a um computador ou celular e toque em “Testar meu microfone” acima. Se o medidor também ficar parado ali, o problema é o headset, o cabo ou o microfone. Alguns headsets sem fio de Xbox só se conectam ao console, então pule este passo nesses casos.',
      },
      {
        title: 'Confira todos os controles de mudo',
        body: 'Procure uma chave ou botão de mudo no headset, no controle do cabo e em qualquer adaptador de headset para Xbox. Em muitos headsets uma luz indica quando o microfone está mutado. Abra também o guia com o botão Xbox, vá em Grupos e chats e confira se você não se mutou ali.',
      },
      {
        title: 'Encaixe o plugue até o fim',
        body: 'O plugue de 3,5 mm precisa entrar por completo na entrada do controle. Um plugue meio encaixado costuma dar som do jogo sem microfone. Desconecte, encaixe de novo com firmeza e teste outro headset, se tiver.',
      },
      {
        title: 'Confira a privacidade e a voz',
        body: 'Abra Configurações, depois Conta, depois Privacidade e segurança online, e confira se você pode se comunicar por voz e texto. Em uma conta infantil, um responsável pode precisar liberar o chat de voz no app Xbox Family Settings.',
      },
      {
        title: 'Confira a saída de áudio e o mixer de chat',
        body: 'Abra Configurações, depois Geral, depois Volume e saída de áudio. Confira se a saída do chat em grupo está no headset e se o volume do headset e o mixer de chat não estão tão baixos a ponto de você não ouvir os outros. Aumente o Monitoramento de microfone para se ouvir no headset.',
      },
      {
        title: 'Atualize o controle',
        body: 'Um software de controle desatualizado pode impedir o microfone do headset de funcionar. Abra Configurações, depois Dispositivos e conexões, depois Acessórios, selecione o controle e procure uma atualização. Mantenha o controle conectado durante a atualização.',
      },
      {
        title: 'Confira as configurações de voz do jogo',
        body: 'Muitos jogos têm configurações próprias de chat de voz, com opções como microfone aberto, apertar para falar ou chat de voz desligado. Se você consegue falar no grupo, mas não em um jogo, procure nas configurações de áudio desse jogo.',
      },
      {
        title: 'Reinicie o console por completo',
        body: 'Segure o botão liga/desliga na frente do console por cerca de 10 segundos até ele desligar e depois ligue de novo. Isso reinicia o console por completo e resolve falhas de áudio que uma reinicialização normal pode não resolver.',
      },
    ],
    faqs: [
      {
        q: 'Por que ninguém me ouve no Xbox?',
        a: 'Confira a chave de mudo do headset e depois se você não se mutou em Grupos e chats. Encaixe o plugue até o fim no controle, veja se a voz está liberada em Privacidade e segurança online e atualize o controle em Dispositivos e conexões.',
      },
      {
        q: 'Por que meu headset tem som no Xbox, mas o microfone não funciona?',
        a: 'Normalmente o plugue não está todo encaixado, o microfone do headset está mutado ou o chat de voz está bloqueado na privacidade. Teste o headset em um computador nesta página. Se o microfone funcionar ali, o problema está no console.',
      },
      {
        q: 'Como sei se meu microfone está mutado no Xbox?',
        a: 'Olhe primeiro a chave ou a luz de mudo do headset. Depois, abra o guia com o botão Xbox, vá em Grupos e chats e veja o ícone de microfone ao lado do seu gamertag. Um microfone riscado significa que você está mutado.',
      },
      {
        q: 'O microfone do Xbox parou depois de uma atualização. O que fazer?',
        a: 'Atualize o controle em Configurações, Dispositivos e conexões, Acessórios, e depois reinicie o console por completo segurando o botão liga/desliga por cerca de 10 segundos. Reconecte o headset em seguida.',
      },
      {
        q: 'Como testo meu microfone no Xbox?',
        a: 'Inicie um chat em grupo sozinho e observe o indicador ao lado do seu gamertag quando fala, ou aumente o Monitoramento de microfone para se ouvir. A página de teste de microfone no Xbox explica os dois.',
      },
    ],
  },

  'fix/ps5-mic-not-working': {
    slug: 'microfone-ps5-nao-funciona',
    nav: 'Microfone do PS5 não funciona',
    blurb: 'Resolva um microfone de headset ou do controle no PS5 que ninguém ouve.',
    title: 'Microfone do PS5 não funciona? 8 soluções para headset e DualSense',
    description:
      'Microfone do PS5 não funciona? Teste o headset aqui e confira o botão de mudo do DualSense, o dispositivo de entrada, o nível do mic, a privacidade e as atualizações do controle.',
    h1: 'Microfone do PS5 não funciona? Veja como resolver',
    lede: 'Teste o headset em um computador ou celular abaixo primeiro. Se o microfone funcionar aqui, o problema é uma configuração do PS5.',
    introTitle: 'Headset, controle ou configurações?',
    intro: [
      'Quando ninguém ouve você no PS5, as causas mais comuns são o botão de mudo do DualSense, o dispositivo de entrada errado, um nível de microfone muito baixo ou as configurações de voz do jogo. O teste acima mostra se o headset funciona. Conecte-o a um computador ou celular e toque em “Testar meu microfone”. Se o medidor se mexer quando você fala, o microfone está bom e o problema está no console.',
      'Os nomes dos menus mudam um pouco entre as atualizações do sistema, então, se algo estiver diferente, procure a opção mais parecida no mesmo menu. Para uma verificação básica no console, veja o [teste de microfone no PS5](/ps5-mic-test).',
    ],
    stepsTitle: 'Resolva um microfone que não funciona no PS5',
    steps: [
      {
        title: 'Teste o headset fora do console',
        body: 'Conecte o headset a um computador ou celular e toque em “Testar meu microfone” acima. Se o medidor também ficar parado ali, o problema é o headset ou o cabo. Alguns headsets sem fio só se conectam ao console, então pule este passo nesses casos.',
      },
      {
        title: 'Confira o botão de mudo do DualSense',
        body: 'O botão abaixo do touchpad do DualSense acende em laranja quando o microfone está mutado. Pressione uma vez para desmutar. Confira também qualquer chave de mudo no próprio headset.',
      },
      {
        title: 'Escolha o dispositivo de entrada certo',
        body: 'Abra Configurações, depois Som, depois Microfone, e confira o dispositivo de entrada. Com um headset conectado, deixe-o selecionado no lugar do microfone embutido do controle. Se você não usa headset, escolha o microfone do controle.',
      },
      {
        title: 'Aumente o nível do microfone',
        body: 'No mesmo menu Microfone, ajuste o nível do microfone e fale. Observe o medidor. Se ele quase não se mexer, aumente o nível. Um nível muito baixo faz você parecer mudo para os outros.',
      },
      {
        title: 'Confira o status do microfone ao entrar',
        body: 'Em Configurações, Som, Microfone, confira a opção de status do microfone ao fazer login. Se estiver como mudo, seu microfone começa mutado toda vez que você liga o console.',
      },
      {
        title: 'Confira a privacidade e o controle dos pais',
        body: 'Abra Configurações, depois Usuários e contas, depois Privacidade, e veja quem pode se comunicar com você. Em uma conta infantil, um responsável pode precisar liberar o chat de voz nas configurações da família.',
      },
      {
        title: 'Atualize o controle',
        body: 'Um software de controle desatualizado pode causar problemas no microfone. Abra Configurações, depois Acessórios, depois Controles, e atualize o software do dispositivo do controle sem fio. Conecte o controle com um cabo USB durante a atualização.',
      },
      {
        title: 'Confira as configurações do grupo e do jogo',
        body: 'Em um grupo, confira se você não se mutou. Nos jogos, procure opções de chat de voz como microfone aberto ou apertar para falar, ou um chat de voz desligado. Se o grupo funciona, mas um jogo não, a causa está nas configurações do jogo.',
      },
    ],
    faqs: [
      {
        q: 'Por que ninguém me ouve no PS5?',
        a: 'Confira primeiro o botão de mudo do DualSense, que fica laranja quando mutado. Depois, veja o dispositivo de entrada e o nível do microfone em Configurações, Som, Microfone, e confira se você não se mutou no grupo.',
      },
      {
        q: 'Por que meu headset tem som no PS5, mas o microfone não funciona?',
        a: 'Normalmente o plugue não está todo encaixado, o dispositivo de entrada está no microfone do controle ou o microfone do headset está mutado. Encaixe o plugue até o fim, escolha o headset em Configurações, Som, Microfone, e confira a chave de mudo do headset.',
      },
      {
        q: 'Por que meu microfone do PS5 começa sempre mutado?',
        a: 'O console tem uma opção de status do microfone ao fazer login. Abra Configurações, Som, Microfone e deixe como ativado.',
      },
      {
        q: 'Como testo meu microfone no PS5?',
        a: 'Abra Configurações, depois Som, depois Microfone, e ajuste o nível do microfone enquanto fala. Um medidor mostra se o console ouve você. A página de teste de microfone no PS5 explica passo a passo.',
      },
      {
        q: 'Atualizar o controle do PS5 resolve problemas de microfone?',
        a: 'Às vezes. Um software de controle desatualizado pode afetar o áudio do headset. Atualize em Configurações, Acessórios, Controles, com o controle conectado por USB.',
      },
    ],
  },

  'fix/mic-too-quiet': {
    slug: 'microfone-muito-baixo',
    nav: 'Microfone muito baixo',
    blurb: 'Deixe um microfone baixo mais alto com as configurações e a posição certas.',
    title: 'Microfone muito baixo? Como aumentar o volume do microfone',
    description:
      'Seu microfone está muito baixo? Aumente o volume de entrada no Windows e no Mac, ajuste a posição do microfone, confira os aplicativos e teste o resultado na hora.',
    h1: 'Microfone muito baixo? Como deixar mais alto',
    lede: 'Inicie o teste e acompanhe a avaliação a cada mudança. O objetivo é um “Bom” estável.',
    introTitle: 'Por que os microfones ficam baixos demais',
    intro: [
      'Um microfone baixo quase sempre tem uma de três causas: você está longe demais dele, o volume de entrada está baixo ou outro microfone, mais distante, está sendo usado sem você perceber. Cada uma é rápida de conferir.',
      'Deixe o teste rodando enquanto segue os passos. O medidor de nível responde na hora, então você vê qual mudança faz diferença.',
    ],
    stepsTitle: 'Deixe seu microfone mais alto',
    steps: [
      {
        title: 'Confira qual microfone está em uso',
        body: 'Leia o nome do dispositivo no painel “Seu microfone”. Se o microfone embutido do notebook ou o da webcam estiver ativo quando você queria usar o headset, selecione o certo. Só isso já resolve muitos microfones baixos.',
      },
      {
        title: 'Chegue mais perto e aponte direito',
        body: 'A distância importa mais do que qualquer configuração. Reduzir a distância pela metade deixa você bem mais alto. A haste de um headset deve ficar a uns dois dedos do canto da boca. Um microfone de mesa funciona melhor a um palmo de distância.',
      },
      {
        title: 'Aumente o volume de entrada no sistema',
        body: 'Windows 11: Configurações, Sistema, Som, clique no microfone em Entrada e aumente o Volume de entrada. Mac: Ajustes do Sistema, Som, Entrada, e arraste o Volume de entrada para a direita. Chromebook: clique no relógio, depois na seta ao lado do controle de volume, e aumente o controle de Entrada.',
      },
      {
        title: 'Confira o ganho no próprio microfone',
        body: 'Microfones USB e interfaces de áudio costumam ter um botão de ganho, e alguns headsets têm uma rodinha de volume no cabo que afeta o microfone. Aumente aos poucos enquanto observa o medidor.',
      },
      {
        title: 'Aumente o nível dentro do aplicativo',
        body: 'Zoom, Discord, Teams e outros têm o próprio volume de entrada. Se você está alto o bastante aqui e baixo lá, a configuração do aplicativo é a que precisa mudar.',
      },
    ],
    faqs: [
      {
        q: 'O que é o Aumento do Microfone no Windows e devo usar?',
        a: 'Ele adiciona uma amplificação extra além do volume de entrada normal. Fica em Mais configurações de som, Gravação, Propriedades do microfone, Níveis, se o seu dispositivo tiver. Aumente aos poucos, porque o reforço aumenta o chiado de fundo junto com a sua voz.',
      },
      {
        q: 'O controle automático de ganho deixa meu microfone mais alto?',
        a: 'Pode deixar. O controle automático de ganho aumenta a fala baixa e reduz a fala alta automaticamente. Navegadores e aplicativos de reunião costumam deixá-lo ligado. O painel abaixo do teste mostra se o seu navegador está usando esse recurso. Ele ajuda, mas não salva um microfone baixo demais desde o início.',
      },
      {
        q: 'Por que o microfone do meu headset é baixo se o resto funciona bem?',
        a: 'Confira se a haste está virada para baixo, na direção da boca, já que muitos headsets mutam quando ela é levantada. Em um headset de plugue único usado com entradas separadas de microfone e fone, você precisa de um adaptador divisor. Sem ele, o computador pode voltar para um microfone embutido.',
      },
      {
        q: 'Estou falando no meu microfone USB, mas continua baixo. O que estou fazendo errado?',
        a: 'Você pode estar falando no lado errado. Muitos microfones de mesa captam o som pela frente, não por cima. Procure o logotipo da marca ou uma luz de mudo, que normalmente marcam a frente, e fale na direção deles.',
      },
      {
        q: 'Meu microfone está alto demais e distorce. O que fazer?',
        a: 'Faça o contrário: diminua o volume de entrada, desligue qualquer reforço e afaste-se um pouco. Se o teste mostrar “Alto” com a fala normal, reduza o nível até aparecer “Bom”.',
      },
    ],
  },

  'fix/mic-permission-blocked': {
    slug: 'permissao-do-microfone-bloqueada',
    nav: 'Permissão do microfone bloqueada',
    blurb: 'Desbloqueie o acesso ao microfone no Chrome, Safari, Edge e Firefox.',
    title: 'Permissão do microfone bloqueada? Como permitir o acesso ao microfone',
    description:
      'Microfone bloqueado no navegador? Veja como permitir o acesso ao microfone no Chrome, Edge, Firefox e Safari, e no Windows, macOS, iPhone e Android.',
    h1: 'Permissão do microfone bloqueada? Como permitir o acesso',
    lede: 'Se o teste diz que o acesso está bloqueado, o navegador ou o dispositivo está dizendo não por você. Veja como mudar isso.',
    introTitle: 'Dois lugares onde o microfone pode ser bloqueado',
    intro: [
      'A permissão do microfone funciona em duas camadas. O navegador decide quais sites podem usar o microfone, e o sistema operacional decide se o navegador pode usá-lo. Um bloqueio em qualquer uma das camadas impede o teste.',
      'Os navegadores lembram a sua resposta. Se você clicou em Bloquear alguma vez ou fechou o aviso algumas vezes, o navegador para de perguntar e recusa em silêncio. Você precisa mudar a configuração e recarregar a página.',
    ],
    stepsTitle: 'Permita o acesso ao microfone',
    steps: [
      {
        title: 'Chrome e Edge',
        body: 'Clique no ícone na ponta esquerda da barra de endereço, ao lado do endereço do site. Encontre Microfone e mude para Permitir. Recarregue a página e toque em “Testar meu microfone” de novo.',
      },
      {
        title: 'Firefox',
        body: 'Clique no ícone de permissões à esquerda da barra de endereço e remova o item “Bloqueado” ao lado do microfone. Recarregue, inicie o teste e escolha Permitir quando o Firefox perguntar.',
      },
      {
        title: 'Safari no Mac',
        body: 'Na barra de menus, escolha Safari e depois Ajustes deste Site (ou Ajustes, Sites, Microfone). Defina Microfone como Permitir e recarregue a página.',
      },
      {
        title: 'iPhone e Android',
        body: 'No iPhone, toque no menu da página na barra de endereço do Safari, escolha Ajustes do Site e defina Microfone como Permitir. No Android, toque no ícone à esquerda da barra de endereço do Chrome, depois em Permissões, e permita o Microfone.',
      },
      {
        title: 'Confira a permissão do sistema',
        body: 'Windows 11: Configurações, Privacidade e segurança, Microfone, e ative o acesso para aplicativos da área de trabalho. Mac: Ajustes do Sistema, Privacidade e Segurança, Microfone, e ative o seu navegador. Depois, feche o navegador por completo e abra de novo.',
      },
    ],
    faqs: [
      {
        q: 'Por que o navegador não pediu permissão?',
        a: 'Ele só pergunta quando ainda não tem uma resposta. Se o site foi bloqueado antes, ou se o sistema bloqueou o navegador, o pedido é recusado sem aviso. Redefina a permissão com os passos acima e o aviso volta a aparecer.',
      },
      {
        q: 'Permiti o microfone e continua bloqueado. E agora?',
        a: 'Recarregue a página, porque as mudanças de permissão nem sempre valem para uma página já aberta. Se não resolver, o bloqueio está no sistema. Confira as configurações de privacidade do microfone do sistema operacional e depois feche o navegador por completo e abra de novo.',
      },
      {
        q: 'É seguro permitir o acesso ao microfone para um site?',
        a: 'Permita para sites em que você confia e tem motivo para usar. A permissão vale só para um site, o navegador mostra um indicador sempre que o microfone está ligado e você pode revogá-la quando quiser. Neste site, o áudio é processado no seu navegador e nunca é enviado.',
      },
      {
        q: 'Como removo o acesso ao microfone depois?',
        a: 'Use o mesmo menu que usou para permitir. Clique no ícone à esquerda da barra de endereço e defina Microfone como Bloquear ou Perguntar. No Chrome, você pode rever todos os sites em Configurações, Privacidade e segurança, Configurações do site, Microfone.',
      },
      {
        q: 'A opção de permissão está acinzentada. Por quê?',
        a: 'Provavelmente o seu dispositivo é gerenciado por uma escola ou empresa que controla o acesso ao microfone de forma centralizada. Só o administrador pode mudar isso. Antivírus ou programas de privacidade com proteção de microfone podem ter o mesmo efeito.',
      },
      {
        q: 'O modo anônimo afeta o acesso ao microfone?',
        a: 'Pode afetar. Janelas anônimas não lembram permissões, então você será perguntado toda vez, e alguns navegadores são mais rígidos nelas. Se o teste falhar em uma janela anônima, tente em uma janela normal.',
      },
    ],
  },

  'fix/mic-echo': {
    slug: 'microfone-com-eco',
    nav: 'Microfone com eco',
    blurb: 'Acabe com o eco e a microfonia em chamadas, lives e gravações.',
    title: 'Por que meu microfone tem eco? Como resolver e tirar o eco do microfone',
    description:
      'Por que meu microfone tem eco? Descubra quem está causando e tire o eco em chamadas, no Discord, no Xbox e no PS5 com fones, cancelamento de eco e ajustes rápidos.',
    h1: 'Por que meu microfone tem eco? Como resolver',
    lede: 'O eco tem poucas causas, e cada uma tem uma solução simples. Grave um trecho abaixo para ouvir o que o seu microfone realmente capta.',
    introTitle: 'Primeiro, descubra de quem é o eco',
    intro: [
      'Esta é a parte que surpreende: se você ouve a própria voz voltando em eco numa chamada, a causa quase sempre está do outro lado. Sua voz sai pelos alto-falantes da outra pessoa, o microfone dela capta e manda de volta para você. Quem precisa resolver é ela, não você.',
      'Se os outros ouvem o próprio eco quando falam com você, o problema está do seu lado. Seu microfone está ouvindo seus alto-falantes. É essa situação que os passos abaixo resolvem.',
    ],
    stepsTitle: 'Tire o eco do seu microfone',
    steps: [
      {
        title: 'Use fones de ouvido',
        body: 'Esta é a solução que sempre funciona. Com fones, o som da chamada nunca chega ao microfone, então não há nada para ecoar.',
      },
      {
        title: 'Deixe o cancelamento de eco ligado',
        body: 'Inicie o teste e confira “Cancelamento de eco” no painel. Os aplicativos de reunião têm o mesmo recurso. Deixe ligado, a menos que esteja gravando música. Se você ativou uma opção como o Som original do Zoom, desative.',
      },
      {
        title: 'Abaixe os alto-falantes e afaste-os do microfone',
        body: 'Se não puder usar fones, abaixe o volume dos alto-falantes e afaste o microfone deles, apontando para o lado oposto.',
      },
      {
        title: 'Procure um segundo aparelho no ambiente',
        body: 'Dois notebooks, ou um notebook e um celular, na mesma chamada e no mesmo cômodo vão ecoar muito. Deixe o microfone e o alto-falante mutados em todos menos um.',
      },
      {
        title: 'Desligue o monitoramento do sistema',
        body: 'No Windows, abra Mais configurações de som, a aba Gravação, as Propriedades do microfone, depois a aba Escutar, e desmarque “Escutar este dispositivo”. Nesta página, confira se “Ouça a si mesmo ao vivo” está desligado.',
      },
    ],
    guide: [
      {
        heading: 'Por que meu microfone tem eco?',
        body: [
          'O microfone ecoa quando capta o som dos alto-falantes e o manda de volta para a chamada. O som sai dos alto-falantes, entra no microfone, volta para a outra pessoa e sai dos alto-falantes dela de novo, uma fração de segundo depois. Esse atraso é o que você ouve como eco.',
          'Os fones quebram esse ciclo, porque o som nunca chega ao microfone. Se não puder usá-los, o cancelamento de eco, um volume mais baixo e afastar o microfone dos alto-falantes são as melhores alternativas.',
        ],
      },
      {
        heading: 'Como tirar o eco do microfone no Xbox, PS5 e outros aparelhos',
        body: [
          '- Xbox e PS5: o eco no chat em grupo geralmente vem do som da TV ou dos alto-falantes chegando ao microfone do controle ou do headset. Use o headset, abaixe o volume da TV e confira se o headset é o dispositivo de áudio do chat selecionado.',
          '- Mac: se o microfone do headset ecoa, abra Ajustes do Sistema, Som, e confira se a Entrada e a Saída estão no mesmo headset. Teste também as configurações de ruído de outro aplicativo.',
          '- Windows: desmarque “Escutar este dispositivo” nas propriedades do microfone e confira se você não selecionou Mixagem estéreo como entrada.',
          '- Discord, Zoom e Teams: deixe o Cancelamento de eco ligado e confira se o Som original está desligado.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Como resolvo o eco do microfone?',
        a: 'Coloque fones primeiro, porque isso impede que o som chegue ao microfone. Depois, deixe o cancelamento de eco ligado, abaixe o volume dos alto-falantes, afaste o microfone deles e mute qualquer segundo aparelho no ambiente. Se os outros ouvem o próprio eco, o problema está do seu lado.',
      },
      {
        q: 'Como tiro o eco do microfone no PS5 ou no Xbox?',
        a: 'Eco no console geralmente significa que o microfone está ouvindo a TV ou os alto-falantes. Use o headset, abaixe o volume da TV e confira se o headset é o dispositivo de chat selecionado, e não o microfone embutido do controle. Encaixe bem o headset e teste-o em um computador para descartar um defeito nele.',
      },
      {
        q: 'Qual a diferença entre eco e microfonia?',
        a: 'Eco é uma repetição atrasada de uma voz. Microfonia é um apito ou uivo que vai crescendo. Os dois vêm de um microfone captando um alto-falante, mas a microfonia acontece quando o som circula rápido e fica mais alto a cada volta, geralmente com o monitoramento ao vivo ligado.',
      },
      {
        q: 'Minhas gravações soam com eco mesmo sem estar em chamada. Por quê?',
        a: 'É o seu ambiente, não um eco eletrônico. O som bate em paredes, piso e mesa antes de chegar ao microfone. Chegue mais perto do microfone e coloque coisas macias no cômodo: cortinas, um tapete, até um edredom atrás de você faz uma diferença audível.',
      },
      {
        q: 'Por que ouço minha própria voz nos meus fones?',
        a: 'Algo está monitorando o seu microfone: um recurso de sidetone no software do headset, a opção “Escutar este dispositivo” no Windows ou um botão de monitoramento em um microfone USB ou interface de áudio. Nosso guia sobre [ouvir o microfone nos fones](/fix/hear-my-mic-in-headphones) explica como ligar e desligar cada um.',
      },
      {
        q: 'O cancelamento de eco piora a qualidade do som?',
        a: 'Um pouco. Ele pode deixar a voz mais fina ou baixar o volume por um instante quando a outra pessoa fala. Para conversas, a troca vale muito a pena. Com fones, você pode desligá-lo para um som mais cheio.',
      },
    ],
  },

  'fix/hear-my-mic-in-headphones': {
    slug: 'ouvir-meu-microfone-no-fone',
    nav: 'Ouvir meu microfone no fone',
    blurb: 'Ligue ou desligue o monitoramento do microfone (sidetone) em qualquer aparelho.',
    title: 'Monitoramento do microfone: como ouvir seu microfone nos fones',
    description:
      'Quer ouvir o seu microfone nos fones? Use o monitor ao vivo aqui ou ative o monitoramento do microfone no Windows, no Mac e em headsets gamer. Veja também como desligar.',
    h1: 'Como ouvir seu microfone nos fones',
    lede: 'Ouvir a própria voz nos fones se chama monitoramento do microfone ou sidetone. Experimente na hora abaixo ou deixe configurado de vez.',
    introTitle: 'Por que você pode querer se ouvir',
    intro: [
      'Fones fechados abafam a sua própria voz, e a maioria das pessoas passa a falar mais alto sem perceber. Mandar um pouco do microfone de volta para os ouvidos resolve isso. Também é o jeito mais simples de conferir como o microfone soa enquanto você o ajusta.',
      'Para uma verificação rápida, inicie o teste acima e ative “Ouça a si mesmo ao vivo”. Funciona em qualquer navegador e para quando você sai da página. Se quiser o monitoramento o tempo todo, em jogos e chamadas, use uma das opções do sistema abaixo.',
    ],
    stepsTitle: 'Formas de ouvir o microfone nos fones',
    steps: [
      {
        title: 'Agora mesmo, no navegador',
        body: 'Coloque os fones, toque em “Testar meu microfone” e ative “Ouça a si mesmo ao vivo”. Você ouve o seu microfone na hora.',
      },
      {
        title: 'No Windows',
        body: 'Abra Configurações, Sistema, Som e depois Mais configurações de som. Na aba Gravação, clique duas vezes no microfone, abra a aba Escutar, marque “Escutar este dispositivo”, escolha os seus fones e clique em Aplicar.',
      },
      {
        title: 'No Mac',
        body: 'O macOS não tem um botão de monitoramento. Abra o QuickTime Player, escolha Arquivo e depois Nova Gravação de Áudio, e aumente o controle de volume na janela de gravação. Você ouve o microfone enquanto essa janela estiver aberta.',
      },
      {
        title: 'Em um headset gamer ou USB',
        body: 'Procure “Sidetone” ou “Monitoramento do microfone” no aplicativo do headset, ou um botão específico no headset ou no adaptador USB. Esse monitoramento acontece dentro do headset, então não tem atraso perceptível.',
      },
      {
        title: 'Em um microfone USB ou interface de áudio',
        body: 'Conecte os fones no próprio microfone ou na interface e ative o monitoramento direto pela chave ou botão. Assim como o sidetone do headset, não tem atraso.',
      },
    ],
    faqs: [
      {
        q: 'Por que há atraso quando me ouço?',
        a: 'O monitoramento por software, incluindo a opção do navegador e o “Escutar este dispositivo” do Windows, passa o som pelo sistema de áudio do computador, o que adiciona um pequeno atraso. O monitoramento por hardware, embutido em headsets, microfones USB e interfaces, não passa pelo computador e não tem atraso audível.',
      },
      {
        q: 'Como paro de ouvir meu microfone nos fones?',
        a: 'Desfaça a opção que estiver ligada: desmarque “Escutar este dispositivo” no Windows, coloque o Sidetone ou o Monitoramento do microfone em zero no aplicativo do headset, abaixe o monitoramento direto do microfone ou da interface, ou desligue “Ouça a si mesmo ao vivo” aqui.',
      },
      {
        q: 'Posso monitorar o microfone com fones Bluetooth?',
        a: 'Pode, mas o atraso é grande o bastante para atrapalhar, muitas vezes um quinto de segundo ou mais. A qualidade do som também cai enquanto o microfone de um headset Bluetooth está ativo. Fones com fio são uma escolha muito melhor para monitorar.',
      },
      {
        q: 'Posso ouvir meu microfone no PlayStation ou no Xbox?',
        a: 'Sim. No Xbox, pressione o botão Xbox, abra as configurações de áudio na parte de baixo do guia e ajuste o Monitoramento de microfone. No PlayStation 5, procure o volume do sidetone em Som, Microfone, quando um headset compatível estiver conectado. Nem todo headset tem esse recurso.',
      },
      {
        q: 'Os outros vão ouvir o meu monitoramento?',
        a: 'Não. O monitoramento só muda o que vai para os seus próprios fones. O que os outros ouvem é o sinal do microfone em si, que é igual com o monitoramento ligado ou desligado.',
      },
    ],
  },

  'fix/discord-mic-not-working': {
    slug: 'microfone-discord-nao-funciona',
    nav: 'Microfone do Discord não funciona',
    blurb: 'Resolva, passo a passo, um microfone que ninguém ouve no Discord.',
    title: 'Microfone do Discord não funciona? 9 soluções que funcionam',
    description:
      'Microfone do Discord não funciona ou ninguém te ouve? Teste o microfone aqui e corrija o dispositivo de entrada, a sensibilidade, o apertar para falar, o mudo e as permissões.',
    h1: 'Microfone do Discord não funciona? Veja como resolver',
    lede: 'Teste o microfone abaixo primeiro. Se o medidor se mexer aqui, o problema está no Discord ou nas configurações do sistema, e os passos abaixo vão encontrá-lo.',
    introTitle: 'Descubra se o problema é o microfone ou o Discord',
    intro: [
      'Quando ninguém ouve você no Discord, a causa é uma de duas: o microfone não está mandando som para o computador, ou o Discord está ignorando o microfone. O teste acima resolve essa dúvida em segundos. Toque em “Testar meu microfone” e fale. Se o medidor se mexer, o microfone e o sistema estão bem, e a solução está dentro do Discord.',
      'Se o medidor ficar parado, deixe o Discord de lado por enquanto e use nosso guia geral para [resolver um microfone que não funciona](/fix/mic-not-working). O Discord não consegue ouvir nada que o computador não ouve.',
    ],
    stepsTitle: 'Resolva o microfone no Discord',
    steps: [
      {
        title: 'Teste o microfone nesta página',
        body: 'Toque em “Testar meu microfone”, permita o acesso e fale. Anote o nome do microfone no painel “Seu microfone”. É esse que o Discord precisa usar.',
      },
      {
        title: 'Confira se você não está mutado ou ensurdecido',
        body: 'Olhe os ícones de microfone e fone ao lado do seu nome, no canto inferior esquerdo do Discord. Um traço vermelho no microfone significa que você está mutado, e no fone significa que está ensurdecido, o que também te deixa mudo. Um administrador do servidor também pode mutar você, o que aparece como outro ícone no seu nome no canal de voz.',
      },
      {
        title: 'Escolha o dispositivo de entrada certo',
        body: 'Clique na engrenagem ao lado do seu nome para abrir as Configurações de usuário e depois em Voz e vídeo. Defina o Dispositivo de entrada como o microfone que funcionou nesta página. “Padrão” segue o que o Windows ou o macOS considera padrão, e pode ser um dispositivo diferente do que você imagina.',
      },
      {
        title: 'Faça o Teste de microfone do Discord',
        body: 'Em Voz e vídeo, clique em Vamos verificar, em Teste de microfone, e fale. A barra deve se mexer e você deve se ouvir. Se isso acontecer, o Discord está recebendo o microfone e o problema está mais abaixo na lista.',
      },
      {
        title: 'Confira o modo de entrada e a sensibilidade',
        body: 'Em Modo de entrada, confira se você não deixou Pressione para falar ligado sem tecla definida. Com Detecção de voz, ative “Determinar automaticamente a sensibilidade de entrada” ou desative e arraste o controle até a sua voz normal cair na parte verde da barra. O Discord sugere desativar a opção automática se o ambiente for barulhento ou se o seu volume variar.',
      },
      {
        title: 'Confira as permissões do Windows ou do macOS',
        body: 'No Windows 11, abra Configurações, Privacidade e segurança, Microfone, e ative o Acesso ao microfone e “Permitir que aplicativos da área de trabalho acessem seu microfone”. No Mac, abra Ajustes do Sistema, Privacidade e Segurança, Microfone, e confira se o Discord está ativado. Reinicie o Discord depois da mudança.',
      },
      {
        title: 'Desative o modo exclusivo no Windows',
        body: 'Outro aplicativo pode travar o microfone e impedir o Discord de usá-lo. Abra as configurações de Som, depois Mais configurações de som, depois a aba Gravação. Clique duas vezes no microfone, abra Avançado e desmarque “Permitir que aplicativos assumam o controle exclusivo deste dispositivo”.',
      },
      {
        title: 'Desligue e ligue o processamento de áudio',
        body: 'Em Voz e vídeo, experimente desligar a Supressão de ruído, o Cancelamento de eco e o Controle automático de ganho, um de cada vez, para ver se algum deles está cortando a sua voz. O próprio Discord sugere alternar essas opções ao investigar problemas.',
      },
      {
        title: 'Redefina a voz, atualize e reinicie',
        body: 'No final de Voz e vídeo, procure a opção de redefinir as configurações de voz. Depois, feche o Discord por completo e abra de novo. Atualize o driver de áudio e reinicie o computador se ainda não funcionar.',
      },
    ],
    guide: [
      {
        heading: 'O microfone funciona no teste, mas ninguém me ouve no Discord',
        body: [
          'Este é o caso mais comum. Quase sempre é uma de três coisas: o Dispositivo de entrada do Discord está no microfone errado, a sensibilidade de entrada está tão alta que sua voz nunca passa do limite, ou você está no modo Pressione para falar sem apertar a tecla.',
          'Confira nessa ordem. Se você usa um headset com haste, lembre que o microfone embutido do notebook e o microfone do headset aparecem os dois na lista, e o Discord só usa um.',
        ],
      },
      {
        heading: 'O microfone do Discord corta ou só funciona às vezes',
        body: [
          'Cortes geralmente vêm da sensibilidade de entrada. Se a sua voz cai abaixo do limite entre as palavras, o Discord para de transmitir, o que soa como sílabas cortadas. Baixe o controle ou mude para a sensibilidade automática.',
          'Algumas pessoas percebem que os cortes só acontecem durante uma transmissão ou com um jogo aberto. Nesse caso, desative a sensibilidade automática ou a supressão de ruído e compare. Headsets sem fio também podem falhar com a bateria fraca ou com o receptor em uma porta ruim.',
        ],
      },
      {
        heading: 'Discord no navegador',
        body: [
          'Se você usa o Discord em discord.com no navegador, o navegador precisa de permissão de microfone para esse site. Clique no ícone à esquerda da barra de endereço, defina Microfone como Permitir e recarregue a aba. O teste desta página usa o mesmo acesso do navegador, então, se funciona aqui, a aba do Discord só precisa da própria permissão.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Por que meu microfone não funciona no Discord?',
        a: 'Os motivos mais comuns são o Dispositivo de entrada errado em Voz e vídeo, estar mutado ou ensurdecido, Pressione para falar sem tecla, uma sensibilidade de entrada alta demais, ou o Windows ou o macOS impedindo o Discord de usar o microfone. Teste o microfone nesta página primeiro para saber de que lado está o problema.',
      },
      {
        q: 'Por que ninguém me ouve no Discord se o microfone funciona?',
        a: 'Confira o Dispositivo de entrada do Discord, o Modo de entrada e a barra de sensibilidade. Um microfone que funciona no sistema ainda pode ser silenciado pelo limite de sensibilidade do Discord, que bloqueia qualquer som mais baixo do que o limite definido.',
      },
      {
        q: 'Como testo meu microfone no Discord?',
        a: 'Abra as Configurações de usuário, depois Voz e vídeo, e clique em Vamos verificar, em Teste de microfone. O Discord toca a sua voz de volta. Você também pode testar o microfone nesta página, o que tira o Discord da equação.',
      },
      {
        q: 'Por que o microfone do Discord fica cortando?',
        a: 'Na maioria das vezes, o limite de sensibilidade de entrada está alto demais e as partes mais baixas da sua fala não contam. Baixe o limite ou ative a sensibilidade automática. Supressão de ruído, bateria fraca do headset e uma conexão sem fio ruim também podem causar isso.',
      },
      {
        q: 'O Discord no celular também precisa de permissão de microfone?',
        a: 'Sim. No iPhone, vá em Ajustes, role até o Discord e ative o Microfone. No Android, abra Configurações, Apps, Discord, Permissões e permita o Microfone. Sem isso, o Discord não consegue ouvir o microfone do celular.',
      },
      {
        q: 'Meu microfone funciona no PC, mas não no Discord do Xbox ou do PlayStation. Por quê?',
        a: 'O chat de voz no console usa as configurações de áudio do próprio console, não as do PC. Confira se o headset é a entrada selecionada no console, se não está mutado e se as configurações de grupo ou chat do console permitem voz. Nossa página de [teste de microfone no Xbox](/xbox-mic-test) mostra os passos no console.',
      },
    ],
  },
};
