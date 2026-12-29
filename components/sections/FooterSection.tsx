import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { footer } from "@/content/footer";
import { contact } from "@/content/contact";

export function FooterSection() {
  return (
    <div className="wrap footer-inner">
      <div className="flex items-center gap-3">
        <span className="footer-mark" aria-hidden="true">{site.name.split(" ").map((word) => word[0]).join("")}</span>
        <div>
          <span>© {site.year} {site.name}</span>
          {site.draft && <small className="block">{footer.notice}</small>}
        </div>
      </div>
      <span className="hidden sm:block">{contact.location}</span>
      <a href="#main" className="text-link shrink-0">{footer.top}<ArrowUp size={16} /></a>
    </div>
  );
}
