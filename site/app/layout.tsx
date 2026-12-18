import "./globals.css";
import Interaction from "./Interaction";
export const metadata = {
  title: "Evyplex | Release evidence",
  description: "Trace changes from approved requirements to production.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Interaction>{children}</Interaction>
      </body>
    </html>
  );
}
