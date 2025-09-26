import "./globals.css";
import Image from "next/image";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav className="flex items-center justify-between p-4 bg-white shadow-md">
            <Image
              src="/images/smartcliff_logo.jfif-removebg-preview.png"
              alt="Smartcliff Logo"
              width={70}
              height={80}
              priority
            />
            <div className="nav-links flex gap-6">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              {/* <Link href="/contact">Contact</Link> */}
            </div>
          </nav>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
