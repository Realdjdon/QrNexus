import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Are the QR codes really 100% free forever?",
    a: "Yes. We believe basic utility tools should be free. You can generate unlimited codes and download them without ever paying a dime or creating an account."
  },
  {
    q: "Do the QR codes expire?",
    a: "No. The static QR codes generated on NexusQR directly encode your data. Because they don't route through our servers, they will continue to work indefinitely as long as your destination URL exists."
  },
  {
    q: "Can I use these QR codes for commercial purposes?",
    a: "Absolutely. You are free to use the generated QR codes for both personal and commercial projects, including printing them on packaging, billboards, or business cards."
  },
  {
    q: "Is my data secure?",
    a: "Yes. All QR generation happens client-side in your browser. We do not store your data, URLs, or generated codes on our servers."
  },
  {
    q: "Why isn't my QR code scanning?",
    a: "Scannability issues usually stem from contrast or density. Ensure there is high contrast between your foreground and background colors. If you added a large logo, increase the Error Correction level to 'High' or 'Quartile'."
  },
  {
    q: "What is the best format for printing?",
    a: "For professional printing, always use SVG or PDF formats. These are vector formats that can be scaled infinitely without losing quality or becoming pixelated."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">Everything you need to know about NexusQR.</p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-lg font-medium">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
