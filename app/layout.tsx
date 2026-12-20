import "./globals.css";
export const metadata = {
  title: "Đi chơi với tớ nhé?",
  description: "Có một chiếc thư mời dành riêng cho cậu. Mở ra xem nè!",
  robots: {index: false, follow: false},
  icons: { icon: "/favicon.svg" }
};
export default function Layout({ children }: {children: React.ReactNode}) {
  return <html lang="vi"><body>{children}</body></html>
}
