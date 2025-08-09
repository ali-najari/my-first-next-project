import style from "./globals.module.scss";
import Footer from "../components/footer";
import Header from "../components/header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa">
      <body>
        <div className={style.layoutWrapper}>
          <header>
            <Header />
          </header>
          <main>{children}</main>
          <footer>
            <Footer />
          </footer>
        </div>
        <div id="modalRoot"/>
      </body>
    </html>
  );
}
