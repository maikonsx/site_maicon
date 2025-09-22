
import type { PortfolioItem, Service, NavLink, SocialLink } from './types';
import { Code, Palette, Laptop, Linkedin, Instagram } from './components/icons';

export const NAV_LINKS: NavLink[] = [
  { href: '#about', label: 'Sobre' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#services', label: 'Serviços' },
  { href: '#contact', label: 'Contato' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: 'Project Alpha',
    category: 'Branding',
    image: 'https://picsum.photos/seed/alpha/1080/1350',
    challenge: 'Redefinir a identidade visual de uma marca de tecnologia para refletir inovação e confiança.',
    solution: 'Desenvolvemos um logotipo dinâmico e uma paleta de cores vibrantes, acompanhados de um guia de estilo abrangente para garantir consistência em todas as plataformas.',
    gallery: [
      'https://picsum.photos/seed/alpha-1/1080/1350',
      'https://picsum.photos/seed/alpha-2/1080/1350',
      'https://picsum.photos/seed/alpha-3/1080/1350',
    ],
  },
  {
    id: 2,
    title: 'Project Beta',
    category: 'Web Design',
    image: 'https://picsum.photos/seed/beta/1080/1350',
    challenge: 'Criar uma experiência de e-commerce intuitiva e responsiva para uma startup de moda.',
    solution: 'Projetamos uma interface limpa e focada no produto, com um fluxo de checkout otimizado, resultando em um aumento de 25% na conversão.',
    gallery: [
      'https://picsum.photos/seed/beta-1/1080/1350',
      'https://picsum.photos/seed/beta-2/1080/1350',
      'https://picsum.photos/seed/beta-3/1080/1350',
    ],
  },
  {
    id: 3,
    title: 'Project Gamma',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/gamma/1080/1350',
    challenge: 'Melhorar a usabilidade de um aplicativo de fitness existente para aumentar o engajamento do usuário.',
    solution: 'Através de pesquisa com usuários e prototipagem, redesenhamos a navegação principal e introduzimos recursos de gamificação, elevando a retenção em 40%.',
    gallery: [
      'https://picsum.photos/seed/gamma-1/1080/1350',
      'https://picsum.photos/seed/gamma-2/1080/1350',
      'https://picsum.photos/seed/gamma-3/1080/1350',
    ],
  },
   {
    id: 4,
    title: 'Project Delta',
    category: 'Web Design',
    image: 'https://picsum.photos/seed/delta/1080/1350',
    challenge: 'Desenvolver um site institucional para uma consultoria financeira, transmitindo seriedade e modernidade.',
    solution: 'Criamos um layout estruturado com infográficos interativos e uma navegação clara, posicionando a empresa como líder de mercado.',
    gallery: [
      'https://picsum.photos/seed/delta-1/1080/1350',
      'https://picsum.photos/seed/delta-2/1080/1350',
      'https://picsum.photos/seed/delta-3/1080/1350',
    ],
  },
    {
    id: 5,
    title: 'Project Epsilon',
    category: 'Branding',
    image: 'https://picsum.photos/seed/epsilon/1080/1350',
    challenge: 'Lançar a identidade de uma nova cafeteria artesanal, focada em um público jovem e urbano.',
    solution: 'Uma identidade visual com tipografia manual e ilustrações personalizadas foi criada, refletindo o caráter único e acolhedor do espaço.',
    gallery: [
      'https://picsum.photos/seed/epsilon-1/1080/1350',
      'https://picsum.photos/seed/epsilon-2/1080/1350',
      'https://picsum.photos/seed/epsilon-3/1080/1350',
    ],
  },
  {
    id: 6,
    title: 'Project Zeta',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/zeta/1080/1350',
    challenge: 'Otimizar o onboarding de um software SaaS para reduzir a taxa de abandono inicial.',
    solution: 'Implementamos um tour guiado interativo e checklists de progresso, o que diminuiu o abandono nos primeiros 7 dias em 60%.',
    gallery: [
      'https://picsum.photos/seed/zeta-1/1080/1350',
      'https://picsum.photos/seed/zeta-2/1080/1350',
      'https://picsum.photos/seed/zeta-3/1080/1350',
    ],
  },
];

export const SERVICES: Service[] = [
    {
        icon: Palette,
        title: 'Logo & Identidade Visual',
        description: 'Desenvolvendo logos e identidades visuais únicas que fortalecem sua marca e comunicam seus valores de forma clara.',
    },
    {
        icon: Laptop,
        title: 'Artes e Conteúdo Digital',
        description: 'Criando artes personalizadas para redes sociais, banners e campanhas, com design estratégico que chama atenção.',
    },
    {
        icon: Code,
        title: 'Design com Inteligência Artificial',
        description: 'Especialista em usar IA para acelerar o processo criativo e gerar resultados visuais inovadores e exclusivos para cada cliente.',
    }
];

export const SOCIAL_LINKS: SocialLink[] = [
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'Instagram', href: '#', icon: Instagram },
];
