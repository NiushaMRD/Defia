import "./globals.css";

export const metadata = {
  title: "زیبایی با امضای خودت",
  description:
    " فروشگاه آنلاین لوازم آرایشی، مراقبت پوست و مو، عطر و ادکلن و اکسسوری دیفیا",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}