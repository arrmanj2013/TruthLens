import './globals.css';

export const metadata = {
  title: 'AI Trivia Generator',
  description: 'Generate trivia questions with AI and play instantly.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
