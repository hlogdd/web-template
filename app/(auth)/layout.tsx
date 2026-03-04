import BaseLayoutAuthenticate from "@/packages/layouts/BaseLayoutAuthenticate";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <BaseLayoutAuthenticate>{children}</BaseLayoutAuthenticate>;
}
