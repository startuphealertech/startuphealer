import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import LeadMagnetPopup from "@/components/LeadMagnetPopup";
import ConsultationModal from "@/components/consultation/ConsultationModal";
import LoginModal from "@/components/auth/LoginModal";
import Chatbot from "@/components/Chatbot";
import { caveat, manrope } from "@/components/ui/fonts";
import RevealObserver from "./RevealObserver";
import "./site.css";

/**
 * Public-site frame (approved "Concept 01 · Elegant Gradient" design): header, footer, WhatsApp button,
 * chatbot and the shared popups. Used by app/(site)/layout.tsx and app/not-found.tsx.
 * `#site-root` is also the portal target of the design popups (components/ui/Modal.tsx).
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="site-root" className={`site ${manrope.variable} ${caveat.variable}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {/* Without JavaScript the scroll-reveal never runs, so show everything. */}
      <noscript>
        <style>{".site .rv{opacity:1;translate:none}"}</style>
      </noscript>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
      <Chatbot />
      <LeadMagnetPopup />
      <ConsultationModal />
      <LoginModal />
      <RevealObserver />
    </div>
  );
}
