import type { Metadata, Viewport } from "next";
import "@fontsource-variable/baloo-2";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./globals.css";
import { AppProvider } from "@/lib/client";
import { Shell } from "@/components/shell";

export const metadata: Metadata = { title: "Vườn Tiếng Anh - Học tiếng Anh từ con số 0", description: "Học tiếng Anh cho người Việt từ Pre-A1 đến C2: bài học có hoạt hình, trò chơi, truyện, luyện phát âm và giáo viên AI." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f766e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="vi" data-theme="kid" suppressHydrationWarning><body><AppProvider><Shell>{children}</Shell></AppProvider></body></html>;
}
