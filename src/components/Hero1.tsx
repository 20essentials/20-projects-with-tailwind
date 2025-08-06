import '@/styles/Hero1.css';
import { withBase } from '@/utils/functionsTs';

const tailwindSrc = withBase('/assets/tailwindcss.svg');

export function Hero1() {
  return (
    <article className='hero1'>
      <h3>20 Projects With Tailwind <img src={tailwindSrc} alt="Tailwind Logo" /></h3>
    </article>
  );
}
