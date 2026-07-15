import { Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500","600", "700"],
});

export const metadata = {
  title: "Happy Birthday!",
  description: "A special little world made just for you.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${quicksand.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col select-none bg-black">{children}</body>
    </html>
  );
}
