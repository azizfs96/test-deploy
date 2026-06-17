export const metadata = {
  title: "Hello Deploy.sa",
  description: "تطبيق اختبار منشور عبر Deploy.sa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
