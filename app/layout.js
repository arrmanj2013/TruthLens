import './globals.css';

export const metadata = {
  title: 'TruthLens Web',
  description: 'AI vs Real video detection web app'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
