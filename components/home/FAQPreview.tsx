import Link from "next/link";
import { Plus } from "lucide-react";
import { faqs } from "@/content/faq";

export function FAQPreview({ expanded = false }: { expanded?: boolean }) {
  return (
    <section className="studio-section studio-faq" id="faq" aria-labelledby="faq-title">
      <div className="site-shell studio-services__grid">
        <header>
          <h2 className="studio-title" id="faq-title">Frequently Asked <em>Questions.</em></h2>
          {!expanded && <Link className="studio-text-link" href="/about#faq">More questions</Link>}
        </header>
        <div className="studio-questions">
          {(expanded ? faqs : faqs.slice(0, 4)).map(({ question, answer }) => (
            <details key={question} name="studio-faq">
              <summary>{question}<Plus size={19} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
