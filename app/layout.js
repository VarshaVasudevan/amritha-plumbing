import './globals.css';

export const metadata = {
  title: 'Amrutha Plumbing Solutions | 30 Years of Professional Experience',
  description:
    'Professional plumbing works with 30 years of experience. Bathroom, kitchen, sanitary, concealed plumbing, swimming pool plumbing. Call R. Ranjith: 9746 172842',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}