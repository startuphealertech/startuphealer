import HomeContentPage from "@/components/admin/HomeContentPage";

// Rendered only after AdminShell's admin access check, so it opts out of instant-navigation validation;
// see app/admin/page.tsx for the full reason. `instant` must live in this Server Component file.
export const instant = false;

export default function Page() {
  return <HomeContentPage />;
}
