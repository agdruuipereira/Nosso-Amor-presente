export type MoodId =
  | 'feliz'
  | 'carinho'
  | 'cansada'
  | 'saudade'
  | 'sonhadora'
  | 'grata';

export type CardCategory = 'amor' | 'encorajamento' | 'promessa' | 'biblia';

export interface MoodOption {
  id: MoodId;
  label: string;
  shortDesc: string;
  responseTitle: string;
  responseMessage: string;
  petalColors: string[];
}

export interface DailyCard {
  id: string;
  number: string;
  category: CardCategory;
  categoryLabel: string;
  moods: MoodId[];
  title: string;
  quote: string;
  ps: string;
  reference?: string;
  accentHex: string;
}

export interface RoseItem {
  id: string;
  name: string;
  colorName: string;
  meaning: string;
  dedication: string;
  outerHex: string;
  midHex: string;
  innerHex: string;
  petalBurst: string[];
}

export interface PhotoMemory {
  id: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  imageUrl: string;
  aspect: 'wide' | 'tall';
  objectPosition?: string;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  dedication: string;
  melodyIndex: number;
  externalUrl?: string;
}

export interface MilestoneItem {
  id: string;
  dateLabel: string;
  title: string;
  detail: string;
}

export interface GiftProfile {
  wifeName: string;
  husbandName: string;
  heroTitle: string;
  heroIntro: string;
  startDate: string; // ISO date string YYYY-MM-DD (juntos)
  civilMarriageDate: string; // ISO date string YYYY-MM-DD (casamento civil)
  religiousMarriageDate: string; // ISO date string YYYY-MM-DD (casamento religioso)
  letterSalutation: string;
  letterParagraphs: string[];
  letterClosing: string;
}

export const HERO_BOUQUET_IMAGE = import.meta.env.BASE_URL + 'assets/aistudio/IMG_8251_050513f2.jpg';

export const DEFAULT_PROFILE: GiftProfile = {
  wifeName: 'Meu Amor',
  husbandName: 'Com todo o meu amor, seu marido',
  heroTitle: 'Para a mulher que transforma todos os meus dias em poesia',
  heroIntro:
    'Guardei neste cantinho as fotos do nosso casamento, rosas de todas as cores, a nossa trilha sonora, promessas da Palavra de Deus e palavras escritas para acompanhar o seu coração em qualquer dia e em qualquer humor.',
  startDate: '2021-11-09',
  civilMarriageDate: '2023-07-28',
  religiousMarriageDate: '2023-09-30',
  letterSalutation: 'Minha amada esposa,',
  letterParagraphs: [
    'Desde o dia 09 de novembro de 2021, quando Deus uniu os nossos caminhos, a minha vida ganhou uma luz mais serena, um riso mais verdadeiro e uma bênção que eu agradeço em todas as minhas orações.',
    'Lembrar do nosso casamento no civil em 28 de julho de 2023 e do nosso sim diante de Deus no altar em 30 de setembro de 2023 enche o meu peito de gratidão. Como diz a Palavra, quem encontra uma esposa encontra algo excelente e recebe uma bênção do Senhor — e você é a maior bênção que Ele me confiou.',
    'Admiro profundamente a sua fé, a força silenciosa que você carrega e a delicadeza com que cuida do nosso lar. Criei este presente para que, em qualquer dia — feliz, cansada ou com saudade — você possa abrir uma carta, ler uma promessa da Bíblia e sentir o quanto é amada, honrada e admirada por mim.',
    'Obrigado por ser minha companheira de oração, minha melhor amiga, minha casa e o grande amor da minha vida. Que o Senhor continue sendo o centro do nosso casamento, o cordão de três dobras que nos sustenta para sempre.',
  ],
  letterClosing: 'Para sempre seu,',
};

export const MOODS: MoodOption[] = [
  {
    id: 'feliz',
    label: 'Feliz e radiante',
    shortDesc: 'Celebrando a leveza de hoje',
    responseTitle: 'O seu sorriso ilumina o meu dia inteiro',
    responseMessage:
      'Ver você feliz é a minha paisagem favorita no mundo. Que hoje seja leve, doce e cheio de motivos para você sorrir ainda mais — eu celebro cada segundo da sua alegria.',
    petalColors: ['#D96B84', '#E8B86D', '#F4C2C2', '#F8DF9D'],
  },
  {
    id: 'carinho',
    label: 'Precisando de carinho',
    shortDesc: 'Um abraço em forma de palavras',
    responseTitle: 'Vem cá, deixa eu te abraçar bem forte',
    responseMessage:
      'Feche os olhos por um instante e sinta o meu abraço apertado. Você nunca precisa dar conta de tudo sozinha — eu estou aqui para cuidar de você, te ouvir e te lembrar o quanto você é preciosa.',
    petalColors: ['#E6A6B4', '#FDF4F5', '#C98A9C', '#DFC38C'],
  },
  {
    id: 'cansada',
    label: 'Cansada ou sobrecarregada',
    shortDesc: 'Pausa, força e encorajamento',
    responseTitle: 'Respire fundo: você já fez mais do que o suficiente',
    responseMessage:
      'Meu amor, permita-se descansar sem culpa. Eu sei o quanto você se dedica e admiro imensamente a sua coragem. Hoje o mundo pode esperar um pouco; o mais importante é o seu bem-estar.',
    petalColors: ['#C8A8D8', '#F6E8EA', '#DFC38C', '#E8C5CF'],
  },
  {
    id: 'saudade',
    label: 'Com saudade',
    shortDesc: 'Contando as horas pelo nosso abraço',
    responseTitle: 'Cada minuto longe só me faz te amar ainda mais',
    responseMessage:
      'Mesmo quando estamos distantes por algumas horas, o meu pensamento volta sempre para você. Mal posso esperar para olhar nos seus olhos, segurar a sua mão e te dar aquele beijo demorado.',
    petalColors: ['#A92646', '#D45773', '#E8A5B5', '#D6B067'],
  },
  {
    id: 'sonhadora',
    label: 'Sonhadora',
    shortDesc: 'Imaginando tudo que ainda vamos viver',
    responseTitle: 'Eu acredito em todos os seus sonhos',
    responseMessage:
      'Você nasceu para voar alto e realizar coisas lindas. Sonhe grande, meu amor — eu estarei sempre na primeira fila torcendo por você e construindo o nosso futuro ao seu lado.',
    petalColors: ['#E8A07E', '#DFC38C', '#F2C6B8', '#D96B84'],
  },
  {
    id: 'grata',
    label: 'Em paz e grata',
    shortDesc: 'Apreciando o que construímos juntos',
    responseTitle: 'A minha maior gratidão é dividir a vida com você',
    responseMessage:
      'Nos pequenos gestos da rotina — um café compartilhado, uma risada na cozinha, um olhar cúmplice — mora a maior riqueza que eu já conheci. Obrigado por fazer da nossa vida um lar tão bonito.',
    petalColors: ['#F9F1EB', '#DFC38C', '#E5B2BE', '#C9A25B'],
  },
];

export const DAILY_CARDS: DailyCard[] = [
  {
    id: 'card-01',
    number: '01',
    category: 'amor',
    categoryLabel: 'Frase de amor',
    moods: ['feliz', 'grata', 'carinho'],
    title: 'Meu lugar favorito',
    quote:
      'Não existe endereço mais bonito no mapa do que o espaço exato onde você encosta a cabeça no meu ombro.',
    ps: 'Com você, qualquer dia comum vira lembrança preciosa.',
    accentHex: '#9E2A4B',
  },
  {
    id: 'card-02',
    number: '02',
    category: 'encorajamento',
    categoryLabel: 'Encorajamento',
    moods: ['cansada', 'sonhadora'],
    title: 'A sua força silenciosa',
    quote:
      'Mesmo nos dias em que você duvida de si mesma, eu vejo a mulher extraordinária, inteligente e corajosa que você é.',
    ps: 'Nunca esqueça o tamanho da luz que você carrega.',
    accentHex: '#B68D40',
  },
  {
    id: 'card-03',
    number: '03',
    category: 'promessa',
    categoryLabel: 'Promessa diária',
    moods: ['carinho', 'cansada', 'saudade'],
    title: 'Sempre do seu lado',
    quote:
      'Nos dias de sol eu celebro ao seu lado; nos dias de chuva eu seguro o guarda-chuva e te lembro que a tempestade sempre passa.',
    ps: 'Você nunca caminha sozinha.',
    accentHex: '#B84A69',
  },
  {
    id: 'card-04',
    number: '04',
    category: 'amor',
    categoryLabel: 'Frase de amor',
    moods: ['saudade', 'feliz'],
    title: 'Apaixonado de novo',
    quote:
      'Eu não me apaixonei por você apenas uma vez. Eu me apaixono de novo toda manhã quando ouço a sua voz e vejo o seu sorriso.',
    ps: 'Você continua fazendo meu coração acelerar.',
    accentHex: '#9E2A4B',
  },
  {
    id: 'card-05',
    number: '05',
    category: 'encorajamento',
    categoryLabel: 'Encorajamento',
    moods: ['cansada', 'carinho'],
    title: 'Permita-se descansar',
    quote:
      'O seu valor não se mede pelo tanto de tarefas que você conclui hoje. Descanse, respire e cuide de si com a mesma ternura que oferece ao mundo.',
    ps: 'Hoje eu cuido de nós dois.',
    accentHex: '#B68D40',
  },
  {
    id: 'card-06',
    number: '06',
    category: 'amor',
    categoryLabel: 'Frase de amor',
    moods: ['grata', 'feliz', 'sonhadora'],
    title: 'A beleza dos detalhes',
    quote:
      'Amo o jeito como você ri de verdade, como seus olhos brilham quando algo te encanta e como a sua presença acalma tudo ao meu redor.',
    ps: 'Cada detalhe seu é um presente na minha vida.',
    accentHex: '#B84A69',
  },
  {
    id: 'card-07',
    number: '07',
    category: 'encorajamento',
    categoryLabel: 'Encorajamento',
    moods: ['sonhadora', 'feliz'],
    title: 'Tudo que você merece',
    quote:
      'Você merece viver histórias lindas, realizar sonhos antigos e colher cada fruto bonito que plantou com tanto coração.',
    ps: 'E eu estarei aplaudindo cada conquista sua.',
    accentHex: '#B68D40',
  },
  {
    id: 'card-08',
    number: '08',
    category: 'promessa',
    categoryLabel: 'Promessa diária',
    moods: ['saudade', 'carinho'],
    title: 'Abraço reservado',
    quote:
      'Existe um abraço demorado, sem pressa nenhuma, guardado especialmente para a próxima vez que nos encontrarmos hoje.',
    ps: 'Vale também beijo na testa e cafuné sem hora para acabar.',
    accentHex: '#9E2A4B',
  },
  {
    id: 'card-09',
    number: '09',
    category: 'amor',
    categoryLabel: 'Frase de amor',
    moods: ['grata', 'carinho', 'feliz'],
    title: 'Minha melhor escolha',
    quote:
      'Dentre todas as decisões que já tomei na vida, escolher dividir os meus dias com você foi, sem dúvida, a mais sábia e feliz.',
    ps: 'Te escolheria em todas as vidas.',
    accentHex: '#9E2A4B',
  },
  {
    id: 'card-10',
    number: '10',
    category: 'encorajamento',
    categoryLabel: 'Encorajamento',
    moods: ['cansada', 'saudade'],
    title: 'Um passo de cada vez',
    quote:
      'Você não precisa resolver o mês inteiro hoje. Um passo gentil já é progresso — e o meu orgulho por você não diminui nos dias difíceis.',
    ps: 'Respira fundo, meu amor. Vai ficar tudo bem.',
    accentHex: '#B68D40',
  },
  {
    id: 'card-11',
    number: '11',
    category: 'promessa',
    categoryLabel: 'Promessa diária',
    moods: ['sonhadora', 'grata'],
    title: 'Nossos próximos anos',
    quote:
      'Quero envelhecer colecionando viagens, cafés da manhã demorados, tardes preguiçosas e a certeza de que a gente sempre se cuidou com amor.',
    ps: 'O melhor da nossa história ainda está acontecendo.',
    accentHex: '#B84A69',
  },
  {
    id: 'card-12',
    number: '12',
    category: 'amor',
    categoryLabel: 'Frase de amor',
    moods: ['feliz', 'saudade', 'sonhadora'],
    title: 'Você é inspiração',
    quote:
      'Amar você me ensinou a ser uma pessoa mais paciente, mais presente e mais grata. Você faz o meu mundo ser infinitamente melhor.',
    ps: 'Obrigado por existir exatamente do jeito que você é.',
    accentHex: '#9E2A4B',
  },
  {
    id: 'card-13',
    number: '13',
    category: 'biblia',
    categoryLabel: 'Palavra de Deus',
    moods: ['feliz', 'grata', 'carinho'],
    title: 'O amor que tudo suporta',
    quote:
      'O amor é paciente, o amor é bondoso. Tudo sofre, tudo crê, tudo espera, tudo suporta. O amor nunca perece.',
    reference: '1 Coríntios 13:4, 7-8',
    ps: 'É esse amor paciente e constante que eu escolho viver com você todos os dias.',
    accentHex: '#8C6A2E',
  },
  {
    id: 'card-14',
    number: '14',
    category: 'biblia',
    categoryLabel: 'Palavra de Deus',
    moods: ['grata', 'sonhadora', 'cansada'],
    title: 'Cordão de três dobras',
    quote:
      'É melhor ter companhia do que estar sozinho, porque maior é a recompensa do trabalho de duas pessoas. Um cordão de três dobras não se rompe com facilidade.',
    reference: 'Eclesiastes 4:9, 12',
    ps: 'Você, eu e Deus no centro do nosso casamento — essa é a nossa força.',
    accentHex: '#8C6A2E',
  },
  {
    id: 'card-15',
    number: '15',
    category: 'biblia',
    categoryLabel: 'Palavra de Deus',
    moods: ['feliz', 'grata', 'carinho'],
    title: 'Bênção do Senhor',
    quote:
      'Quem encontra uma esposa encontra algo excelente; recebeu uma bênção do Senhor.',
    reference: 'Provérbios 18:22',
    ps: 'Todos os dias eu agradeço a Deus pelo privilégio de ser o seu marido.',
    accentHex: '#8C6A2E',
  },
  {
    id: 'card-16',
    number: '16',
    category: 'biblia',
    categoryLabel: 'Palavra de Deus',
    moods: ['saudade', 'feliz', 'sonhadora'],
    title: 'Amor inapagável',
    quote:
      'As muitas águas não podem apagar este amor, nem os rios afogá-lo.',
    reference: 'Cânticos 8:7',
    ps: 'Nenhuma distância ou dificuldade diminui o amor que Deus plantou em nós.',
    accentHex: '#8C6A2E',
  },
  {
    id: 'card-17',
    number: '17',
    category: 'biblia',
    categoryLabel: 'Palavra de Deus',
    moods: ['carinho', 'saudade', 'grata'],
    title: 'O que Deus uniu',
    quote:
      'Assim, eles já não são dois, mas sim uma só carne. Portanto, o que Deus uniu, ninguém o separe.',
    reference: 'Mateus 19:6',
    ps: 'Nossa aliança diante de Deus em 30/09/2023 é para toda a vida.',
    accentHex: '#8C6A2E',
  },
  {
    id: 'card-18',
    number: '18',
    category: 'biblia',
    categoryLabel: 'Palavra de Deus',
    moods: ['cansada', 'carinho', 'sonhadora'],
    title: 'O seu valor excede rubis',
    quote:
      'Mulher virtuosa, quem a achará? O seu valor muito excede o de rubis. Muitas mulheres procedem virtuosamente, mas tu a todas sobrepujas.',
    reference: 'Provérbios 31:10, 29',
    ps: 'Que você nunca esqueça o quanto é preciosa aos olhos de Deus e aos meus.',
    accentHex: '#8C6A2E',
  },
  {
    id: 'card-19',
    number: '19',
    category: 'biblia',
    categoryLabel: 'Palavra de Deus',
    moods: ['cansada', 'carinho'],
    title: 'Força e paz para hoje',
    quote:
      'Não tenha medo, pois estou com você; não desanime, pois eu sou o seu Deus. Eu o fortalecerei e o ajudarei.',
    reference: 'Isaías 41:10',
    ps: 'Entregue o cansaço ao Senhor hoje, meu amor — eu oro por você e seguro a sua mão.',
    accentHex: '#8C6A2E',
  },
];

export const ROSES_GARDEN: RoseItem[] = [
  {
    id: 'rose-red',
    name: 'Rosa Vermelha',
    colorName: 'Rubi Intenso',
    meaning: 'Paixão eterna e devoção',
    dedication:
      'Pelo fogo sereno que nunca se apaga entre nós e pela certeza absoluta de que o meu coração é seu.',
    outerHex: '#8E1C38',
    midHex: '#B9294B',
    innerHex: '#E04F6E',
    petalBurst: ['#8E1C38', '#B9294B', '#E04F6E', '#F39DB0'],
  },
  {
    id: 'rose-pink',
    name: 'Rosa Chá',
    colorName: 'Blush Suave',
    meaning: 'Ternura, carinho e gratidão',
    dedication:
      'Pela sua doçura nos pequenos gestos e pela maneira gentil como você transforma nossa casa em aconchego.',
    outerHex: '#C96B84',
    midHex: '#E295AA',
    innerHex: '#F7C9D6',
    petalBurst: ['#C96B84', '#E295AA', '#F7C9D6', '#FDE8EE'],
  },
  {
    id: 'rose-white',
    name: 'Rosa Branca',
    colorName: 'Pérola Pura',
    meaning: 'Amor verdadeiro e paz',
    dedication:
      'Pela transparência do nosso olhar, pela confiança tranquila e pela paz que eu sinto quando estou ao seu lado.',
    outerHex: '#D8CEC7',
    midHex: '#EFE9E4',
    innerHex: '#FFFFFF',
    petalBurst: ['#FFFFFF', '#F7F1EB', '#E8DDD5', '#DFC38C'],
  },
  {
    id: 'rose-yellow',
    name: 'Rosa Amarela',
    colorName: 'Luz Champanhe',
    meaning: 'Alegria e cumplicidade',
    dedication:
      'Pelas nossas risadas mais sinceras, pela amizade que sustenta nosso casamento e pela luz que você traz a cada manhã.',
    outerHex: '#C89B3C',
    midHex: '#E6BE67',
    innerHex: '#F9E2A8',
    petalBurst: ['#D4A749', '#E6BE67', '#F9E2A8', '#FFF4D4'],
  },
  {
    id: 'rose-lavender',
    name: 'Rosa Lilás',
    colorName: 'Lavanda Poética',
    meaning: 'Encanto e admiração',
    dedication:
      'Por aquela magia rara que senti desde o primeiro encontro e que continua viva toda vez que você entra no ambiente.',
    outerHex: '#8C6C9E',
    midHex: '#B495C6',
    innerHex: '#DFCBEB',
    petalBurst: ['#8C6C9E', '#B495C6', '#DFCBEB', '#F4EBFA'],
  },
  {
    id: 'rose-coral',
    name: 'Rosa Coral',
    colorName: 'Pêssego Dourado',
    meaning: 'Entusiasmo e sonhos',
    dedication:
      'Pela energia vibrante dos seus planos e por tudo o que ainda vamos descobrir, viajar e celebrar de mãos dadas.',
    outerHex: '#C86452',
    midHex: '#E68B78',
    innerHex: '#F9C1B4',
    petalBurst: ['#C86452', '#E68B78', '#F9C1B4', '#FDE2DB'],
  },
  {
    id: 'rose-gold',
    name: 'Rosa Dourada',
    colorName: 'Ouro Eterno',
    meaning: 'Aliança e eternidade',
    dedication:
      'Uma rosa que nunca murcha, feita para simbolizar a nossa aliança e o amor que o tempo só torna mais precioso.',
    outerHex: '#9C7328',
    midHex: '#C69D4B',
    innerHex: '#EFE0B1',
    petalBurst: ['#B68D40', '#D4B26A', '#EFE0B1', '#E295AA'],
  },
];

export const DEFAULT_MEMORIES: PhotoMemory[] = [
  {
    id: 'mem-1',
    title: 'Nosso sim celebrado com toda a alma',
    date: 'O grande dia',
    location: 'Nosso casamento',
    caption:
      'Um beijo de pura alegria, o buquê erguido e o coração transbordando a certeza de que começava ali a fase mais linda das nossas vidas.',
    imageUrl: import.meta.env.BASE_URL + 'assets/aistudio/DSC04946_37fb9467.jpg',
    aspect: 'wide',
    objectPosition: '50% 22%',
  },
  {
    id: 'mem-2',
    title: 'A paz do seu sorriso no meu ombro',
    date: 'Nosso casamento',
    location: 'Abraço de lar',
    caption:
      'Você encostada em mim com esse sorriso sereno é a imagem exata do que significa felicidade verdadeira na minha vida.',
    imageUrl: import.meta.env.BASE_URL + 'assets/aistudio/IMG_8213_d0e4d95c.jpg',
    aspect: 'tall',
    objectPosition: '50% 18%',
  },
  {
    id: 'mem-3',
    title: 'O beijo que selou a nossa eternidade',
    date: 'No altar',
    location: 'Sob as flores e luzes',
    caption:
      'Entre luzes douradas e flores, o tempo parou no instante em que nos tornamos um só — um momento que vou guardar para sempre.',
    imageUrl: import.meta.env.BASE_URL + 'assets/aistudio/DSC04873_89594d55.jpg',
    aspect: 'tall',
    objectPosition: '50% 34%',
  },
  {
    id: 'mem-4',
    title: 'O mundo inteiro sob o nosso véu',
    date: 'Nosso retrato',
    location: 'Só nós dois',
    caption:
      'Quando olho nos seus olhos e vejo esse brilho, sinto que o resto do mundo silencia e só existe o nosso amor.',
    imageUrl: import.meta.env.BASE_URL + 'assets/aistudio/IMG_8251_050513f2.jpg',
    aspect: 'wide',
    objectPosition: '50% 30%',
  },
  {
    id: 'mem-5',
    title: 'A emoção de ver você caminhar até mim',
    date: 'Esperando no altar',
    location: 'O instante inesquecível',
    caption:
      'Não deu para segurar a emoção ao ver o amor da minha vida entrando — ali eu tive a certeza mais bonita de todas.',
    imageUrl: import.meta.env.BASE_URL + 'assets/aistudio/DSC04517_5e66402b.jpg',
    aspect: 'wide',
    objectPosition: '50% 20%',
  },
  {
    id: 'mem-6',
    title: 'Cumplicidade em cada detalhe',
    date: 'Nossa celebração',
    location: 'A doçura do nosso dia',
    caption:
      'Até nos gestos mais simples, o nosso olhar já diz tudo: somos parceiros, melhores amigos e apaixonados para sempre.',
    imageUrl: import.meta.env.BASE_URL + 'assets/aistudio/DSC05556_101097bd.jpg',
    aspect: 'tall',
    objectPosition: '50% 20%',
  },
];

export const DEFAULT_PLAYLIST: PlaylistTrack[] = [
  {
    id: 'track-1',
    title: 'Pétalas ao Amanhecer',
    artist: 'Piano & Cordas · Nossa Trilha Suave',
    duration: '3:42',
    dedication:
      'Para começar o dia com calma, lembrando que você é o meu primeiro e mais doce pensamento.',
    melodyIndex: 0,
  },
  {
    id: 'track-2',
    title: 'Valsa em Rosa e Ouro',
    artist: 'Piano Romântico · Trilha Exclusiva',
    duration: '4:10',
    dedication:
      'A melodia perfeita para fechar os olhos e imaginar a gente dançando devagar na sala de casa.',
    melodyIndex: 1,
  },
  {
    id: 'track-3',
    title: 'Nosso Silêncio Bonito',
    artist: 'Harpa & Felt Piano · Aconchego',
    duration: '3:55',
    dedication:
      'Para os momentos de descanso, quando só queremos sentir a paz de saber que temos um ao outro.',
    melodyIndex: 2,
  },
  {
    id: 'track-4',
    title: 'Sob o Mesmo Céu Estrelado',
    artist: 'Noturno em Fá Maior · Trilha Suave',
    duration: '4:28',
    dedication:
      'Para as noites em que a saudade apertar ou quando quisermos sonhar com os nossos próximos anos.',
    melodyIndex: 3,
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: 'm1',
    dateLabel: '09 de Novembro de 2021',
    title: 'O início de nós dois',
    detail:
      'O dia em que Deus uniu nossos caminhos e começou a escrever a história mais linda da minha vida.',
  },
  {
    id: 'm2',
    dateLabel: '28 de Julho de 2023',
    title: 'Nosso casamento no civil',
    detail:
      'Firmamos oficialmente o compromisso de caminharmos juntos, honrando e cuidando um do outro.',
  },
  {
    id: 'm3',
    dateLabel: '30 de Setembro de 2023',
    title: 'Nosso casamento no religioso',
    detail:
      'No altar, diante de Deus e da nossa família, selamos nossa aliança eterna sob a bênção do Senhor.',
  },
  {
    id: 'm4',
    dateLabel: 'Para sempre',
    title: 'Edificados na Rocha',
    detail:
      'Cada novo ano juntos, com Cristo no centro do nosso lar, multiplicando amor, paz e gratidão.',
  },
];
