import { whatsappLink } from "@/data/site";
import Icon from "@/components/site/Icon";

export default function WhatsAppButton() {
  return (
    <aside aria-label="Quick contact">
      <a className="fab" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with StartupHealer on WhatsApp">
        <Icon name="whatsapp" size={28} />
      </a>
    </aside>
  );
}
