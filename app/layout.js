import './globals.css';

export const metadata = {
  title: 'Devnetra Flagship Products',
  description: 'Web apps, Windows software and Chrome extensions by Devnetra Consultancy.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
