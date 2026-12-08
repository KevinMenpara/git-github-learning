import { Inter } from 'next/font/google';
import Shell from './components/Shell';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: { default: 'Git & GitHub Path', template: '%s | Git & GitHub Path' },
  description:
    'A free, step-by-step guide to Git and GitHub: 48 topics in 16 phases, from your first commit to rebasing, bisect, Actions and Git internals.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
