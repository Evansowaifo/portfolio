import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evans Ogbeide — Machine Learning & Computer Vision",
  description: "Selected work in machine learning, deep learning, computer vision and intelligent systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
