import '../index.css';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import Navbar from '../components/Navbar';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'CloudQuest — Quiz Arena',
  description: 'Timed quizzes, live rankings, and focused learning.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..900;1,9..144,400..900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&family=Rubik:wght@700;800;900&family=Titan+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#f5f3ec] text-[#18332c] dark:bg-[#0c0a23] dark:text-[#f0eeff] font-sans antialiased min-h-screen flex flex-col transition-colors duration-300">
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <div className="flex-1 flex flex-col">{children}</div>
            <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#ffffff',
                color: '#173c34',
                fontSize: '14px',
                fontWeight: '600',
                borderRadius: '16px',
                border: '2px solid #173c34',
                boxShadow: '4px 4px 0 #173c34',
              },
              success: {
                iconTheme: {
                  primary: '#173c34',
                  secondary: '#f7b955',
                },
              },
              error: {
                iconTheme: {
                  primary: '#e65f45',
                  secondary: '#ffffff',
                },
              },
            }}
          />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
