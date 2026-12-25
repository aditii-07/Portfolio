import "./globals.css";

export const metadata = {
  title: "Aditi Singh | Data Analyst & SDE Portfolio",
  description: "Turning curiosity into code, and ideas into impact.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#F6F1EA] text-[#302730] font-mono antialiased selection:bg-[#DA8AA7]/35 selection:text-[#302730]">
        {children}
      </body>
    </html>
  );
}
