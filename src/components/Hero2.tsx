import '@/styles/Hero2.css';
import { InteractiveCard } from './InteractiveCard';
import { withBase } from '@/utils/functionsTs';

function getRandomNiceColor() {
  const hue = Math.floor(Math.random() * 360); // 0-359 grados
  const saturation = Math.floor(Math.random() * 30) + 70; // 70-100% saturación
  const lightness = Math.floor(Math.random() * 20) + 40; // 40-60% luminosidad
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

const arrayOfProjects = [
  {
    nameOfProject: 'Tesla Landing',
    repo: 'https://github.com/20essentials/project-000-905',
    photo: '/assets/n905.avif',
    id: '001'
  },
  {
    nameOfProject: 'Portfolio Dev',
    repo: 'https://github.com/20essentials/project-000-907',
    photo: '/assets/n907.avif',
    id: '002'
  },
  {
    nameOfProject: 'Velada 3 Hero',
    repo: 'https://github.com/20essentials/project-000-863',
    photo: '/assets/n863.avif',
    id: '003'
  },
  {
    nameOfProject: 'Velada 4 Pre-landing',
    repo: 'https://github.com/20essentials/project-000-876',
    photo: '/assets/n876.avif',
    id: '004'
  },
  {
    nameOfProject: 'Velada 5 Pre-landing',
    repo: 'https://github.com/20essentials/project-000-891',
    photo: '/assets/n891.avif',
    id: '005'
  },
  {
    nameOfProject: 'Infojobs Landing',
    repo: 'https://github.com/20essentials/project-000-930',
    photo: '/assets/n930.avif',
    id: '006'
  },
  {
    nameOfProject: 'Mix-Gradient',
    repo: 'https://github.com/20essentials/project-000-998',
    photo: '/assets/n998.avif',
    id: '007'
  },
  {
    nameOfProject: '3d Image Gallery',
    repo: 'https://github.com/20essentials/project-1038',
    photo: '/assets/project-1038.avif',
    id: '008'
  },
  {
    nameOfProject: 'Bubbles Particles',
    repo: 'https://github.com/20essentials/project-1040',
    photo: '/assets/project-1040.avif',
    id: '009'
  },
  {
    nameOfProject: 'Aurora Text',
    repo: 'https://github.com/20essentials/project-1044',
    photo: '/assets/project-1044.avif',
    id: '010'
  },
  {
    nameOfProject: 'Canvas Confetti Cursor',
    repo: 'https://github.com/20essentials/project-1049',
    photo: '/assets/project-1049.avif',
    id: '011'
  },
  {
    nameOfProject: 'Glowing Card',
    repo: 'https://github.com/20essentials/project-1054',
    photo: '/assets/project-1054.avif',
    id: '012'
  },
  {
    nameOfProject: 'Password Strength Indicator',
    repo: 'https://github.com/20essentials/project-1056',
    photo: '/assets/project-1056.avif',
    id: '013'
  },
  {
    nameOfProject: 'Slider',
    repo: 'https://github.com/20essentials/project-1058',
    photo: '/assets/project-1058.avif',
    id: '014'
  },
  {
    nameOfProject: 'Particle Effect Orbit',
    repo: 'https://github.com/20essentials/project-1061',
    photo: '/assets/project-1061.avif',
    id: '015'
  },
  {
    nameOfProject: 'Chart',
    repo: 'https://github.com/20essentials/project-1064',
    photo: '/assets/project-1064.avif',
    id: '016'
  },
  {
    nameOfProject: 'Input Otp',
    repo: 'https://github.com/20essentials/project-1071',
    photo: '/assets/project-1071.avif',
    id: '017'
  },
  {
    nameOfProject: 'DevsLeague Landing Clong',
    repo: 'https://github.com/20essentials/project-1074',
    photo: '/assets/project-1074.avif',
    id: '018'
  },
  {
    nameOfProject: 'La velada 5 Hero Practice',
    repo: 'https://github.com/20essentials/project-1078',
    photo: '/assets/project-1078.avif',
    id: '019'
  },
  {
    nameOfProject: 'La velada 4 Hero Practice',
    repo: 'https://github.com/20essentials/project-1082',
    photo: '/assets/project-1082.avif',
    id: '020'
  }
];

export function Hero2() {
  return (
    <article className='hero2'>
      {arrayOfProjects.map(({ id, nameOfProject, photo, repo }) => (
        // <section key={id} className='am-card'></section>
        <InteractiveCard
          InteractiveColor={getRandomNiceColor()}
          className='am-card'
          key={id}
          urlToGo={repo}
        >
          <img src={withBase(photo)} alt={nameOfProject} />
        </InteractiveCard>
      ))}
    </article>
  );
}
