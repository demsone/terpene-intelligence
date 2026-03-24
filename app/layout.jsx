export const metadata = {
  title: "Terpene Intelligence — Effect Engine",
  description: "Understand your cannabis experience through terpene science. Map your effect states, find your ideal terpene profile.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#08080B" }}>
        {children}
      </body>
    </html>
  );
}
