import AdminDashboard from "@/components/admin/AdminDashboard";

// Instant-navigation validation: this page deliberately renders only after an access check. The admin layout's
// AdminShell (client) withholds its pages until the browser has confirmed the signed-in user is an admin, so the
// server render holds just the "Checking access..." gate and this segment is not rendered there. Rendering it
// earlier would start the dashboard's admin API requests and show admin UI before access is known, so the segment
// opts out of validation (the documented fix for a dropped segment that is withheld on purpose).
// `instant` is route segment config and is read only from Server Component files, so the client dashboard lives in
// components/admin/AdminDashboard.tsx. https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config/instant
export const instant = false;

export default function AdminPage() {
  return <AdminDashboard />;
}
