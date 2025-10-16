import { AuthGuard } from "@/components/guards/AuthGuard";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>;
}
