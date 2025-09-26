
import "./globals.css";
import Image from "next/image";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
    <header>
  <nav>
    <Image
      src="/images/smartcliff_logo.jfif-removebg-preview.png"
      alt="Smartcliff Logo"
      width={70}
      height={80}
      className="image"
      priority
    />
    <div className="nav-links">
      <a href="/">Home</a>
      <a href="/about">About</a>
      {/* <a href="/contact">Contact</a> */}
    </div>
  </nav>
</header>

        <main>{children}</main>
      </body>
    </html>
  );
}
