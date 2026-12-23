// Auth pages (/login, /register): the login popup box of the approved design, shown in-page on the
// site's soft page background. `wide` gives the register form room for its two-column rows.
export default function AuthShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <section className="sec auth">
      <div className="wrap">
        <div className={`auth-box${wide ? " wide" : ""}`}>{children}</div>
      </div>
    </section>
  );
}
