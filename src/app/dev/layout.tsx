// Developer pages. They work only while running `npm run dev` or with NODE_ENV=development.
export const metadata = { title: "BJB dev", robots: { index: false } };

export default function DevLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#F4F4F7", color: "#14132E" }}>
        {children}
      </body>
    </html>
  );
}
