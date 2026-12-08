import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Музей Ламановой — архив моды и портновского искусства',
  description: 'Цифровой архив Музея моды и портновского искусства имени Н. П. Ламановой.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
