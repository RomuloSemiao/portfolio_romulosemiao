import isep from './assets/isep.png'
import planetStill from './assets/planet-still.webp'

export type Lang = 'en' | 'pt'

export function getContent(lang: Lang) {
  const L = (en: string, pt: string) => (lang === 'pt' ? pt : en)
  const gh = 'https://github.com/RomuloSemiao/'
  const t = {
    about: L('About', 'Sobre'), projects: L('Projects', 'Projetos'), off: L('Off hours', 'Fora do código'), contacts: L('Contacts', 'Contactos'), aboutMe: L('About me', 'Sobre mim'),
    goal1: L('I like to ', 'Gosto de '), goal2: L('build useful products', 'construir produtos úteis'), goal3: L(' with clear, maintainable code, and to learn how AI can help us read the universe.', ' com código claro e fácil de manter, e de aprender como a IA pode ajudar a ler o universo.'),
    more: L('Read more', 'Ver mais'), hello1: L("Hi! I'm Rômulo, a ", 'Olá! Sou o Rômulo, '), hello2: L(', born in Rio and living in Porto. ', ', nasci no Rio e vivo no Porto. '), years: L('5+ years', 'Mais de 5 anos'), hello3: L(' building for the web, now also studying AI Engineering at ISEP.', ' a construir para a web, agora também a estudar Engenharia de IA no ISEP.'),
    ai: L('AI, exploring', 'IA, a explorar'), toolsNote: L('Technologies and topics I work with or study.', 'Tecnologias e temas com que trabalho ou que estudo.'), langNote: L('Portuguese (native), English (B1), basic Spanish.', 'Português (nativo), inglês (B1), espanhol básico.'),
    me1: L('I am outgoing and friendly, and I make friends easily. I have real ', 'Sou comunicativo, simpático e faço amizades com facilidade. Tenho '), me2: L('team spirit', 'espírito de equipa'), me3: L(': I help teammates when they need it, and I ask for help when things get hard.', ': ajudo os colegas quando precisam e também peço ajuda nos momentos de dificuldade.'),
    way: L('When many tasks arrive at once, I take notes and set priorities. That is how I keep on track and deliver.', 'Quando surgem muitas tarefas ao mesmo tempo, tomo notas e priorizo. É assim que me organizo e entrego.'),
    h1: L('Astronomy', 'Astronomia'), d1: L('I am fascinated by exoplanets and what their light can tell us. It is why I am taking AI towards astronomy, and I want research to be part of my life.', 'Fascinam-me os exoplanetas e o que a luz deles nos conta. É por isso que estou a levar a IA para a astronomia, e quero que a investigação faça parte da minha vida.'), exo: L('Exoplanets', 'Exoplanetas'),
    h2: L('Food and pizza', 'Gastronomia e pizza'), d2: L('My favourite way to get people together: making pizza and cooking for my friends. Good food, a full table and a long conversation.', 'A minha forma preferida de juntar pessoas: fazer pizza e cozinhar para os amigos. Boa comida, mesa cheia e conversa longa.'), cook: L('Cooking', 'Cozinha'), friends: L('Friends', 'Amigos'),
    h3: L('Games', 'Jogos'), d3: L('A proper nerd. I love playing, and I enjoy looking after my own PC and planning its next upgrade.', 'Um bom nerd. Adoro jogar e gosto de cuidar do meu PC e de planear o próximo upgrade.'),
    d4: L('The soundtrack of my days. Lately it has been mostly Metallica and Korn, with Iron Maiden and Alice in Chains close by.', 'A banda sonora dos meus dias. Ultimamente, sobretudo Metallica e Korn, com Iron Maiden e Alice in Chains por perto.'),
    work: L('Work', 'Percurso'), total: L('Work experience', 'Experiência'), totalValue: L('5+ years', 'Mais de 5 anos'),
    spe1: L('An expert system that reads ', 'Um sistema pericial que lê '), spe2: L('exoplanet transmission spectra', 'espectros de trânsito de exoplanetas'), spe3: L(' from NASA data, identifies the planet, reports chemical species and explains why. Part of my thesis work.', ' com dados da NASA, identifica o planeta, indica espécies químicas e explica porquê. Faz parte da minha tese.'),
    all: L('All repositories', 'Todos os repositórios'), top: L('Back to top', 'Voltar ao topo')
  };
  const slides = [
    { title: 'Spectra', text: L('What is in a distant atmosphere?', 'O que há numa atmosfera distante?'), url: gh + 'spectra', art: `url("${planetStill}")`, fit: 'cover' },
    { title: L('MSc at ISEP', 'Mestrado no ISEP'), text: L('AI to search exoplanet datasets for chemical species and potential biosignatures: my planned thesis.', 'IA para procurar espécies químicas e potenciais bioassinaturas em dados de exoplanetas: a tese que planeio.'), url: gh + 'spectra', art: `#fff url("${isep}") no-repeat`, fit: '82% auto' }
  ];
  const jobs = [
    ['2025 - ' + L('now', 'atual'), L('2 years', '2 anos'), 'Capgemini Engineering', 'SPMS, Airbus Defence and Space (PoC), J&J UK', 'Front-end engineer', 'Next.js & TypeScript'],
    ['2024 - 2025', L('1 year', '1 ano'), 'Agência FG', 'Guess, Brooksfield, Ventureshop', L('Mid front-end developer', 'Front-end pleno'), 'React & Sass'],
    ['2022 - 2024', L('2 years', '2 anos'), 'Cadastra', 'Ambev, New Holland, Thomson Reuters', L('Front-end developer', 'Programador front-end'), 'React & VTEX'],
    ['2021 - 2022', L('7 months', '7 meses'), 'Controplan Software', L('ERP to the web', 'ERP para a web'), L('Front-end intern', 'Estágio front-end'), 'Angular']
  ].map(([dates, length, company, note, role, tech], i) => ({ dates, length, company, note, role, tech, current: i === 0 }))

  return { t, slides, jobs }
}

export type Content = ReturnType<typeof getContent>
