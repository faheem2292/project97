import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitLife",
  description: "Your journey to a healthier lifestyle starts here",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800">
       
        <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
          <h1 className="text-2xl font-extrabold">FitLife</h1>
          <ul className="flex gap-6">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </nav>

        <main className="container mx-auto px-6 py-12">{children}</main>

        
        <footer className="bg-blue-600 text-white text-center py-6 mt-12">
          © 2025 FitLife. Stay Strong, Stay Healthy.
        </footer>
      </body>
    </html>
  );
}
