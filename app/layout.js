import { Anton, Geologica, Public_Sans } from "next/font/google";
import CloudMount from "../components/cloud-mount";
import { Footer, Header } from "../components/chrome";
import "../css/site.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const sans = Public_Sans({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-public" });
const geo = Geologica({ weight: "400", subsets: ["latin"], variable: "--font-geo" });

export const metadata = {
  metadataBase: new URL("https://kurocadence.com"),
  title: { default: "Kuro Cadence — Break The Meta", template: "%s — Kuro Cadence" },
  description: "Kuro Cadence specifies, integrates, and supports custom hardware and physical compute systems in Hyderabad. Break The Meta.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: "#10161c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${sans.variable} ${geo.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CloudMount />
      </body>
    </html>
  );
}
