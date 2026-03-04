import BaseLayoutManagement from "@/packages/layouts/BaseLayoutManagement";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <BaseLayoutManagement>{children}</BaseLayoutManagement>;
}
