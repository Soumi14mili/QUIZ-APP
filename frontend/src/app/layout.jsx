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
      <body className="bg-[#7B00E8] text-[#FFFDF5] font-sans antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <div className="flex-1 flex flex-col">{children}</div>
            <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#FFFDF5',
                color: '#3E007A',
                fontSize: '14px',
                fontWeight: '700',
                borderRadius: '18px',
                border: '3px solid #3E007A',
                boxShadow: '4px 4px 0 #3E007A',
              },
              success: {
                iconTheme: {
                  primary: '#3E007A',
                  secondary: '#CEFF1A',
                },
              },
              error: {
                iconTheme: {
                  primary: '#FF5A36',
                  secondary: '#FFFDF5',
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
