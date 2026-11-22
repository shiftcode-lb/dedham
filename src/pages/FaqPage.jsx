import PageMeta from '../components/PageMeta';
import SchemaMarkup from '../components/SchemaMarkup';
import { faqs } from '../data/faq';
import { faqSchema } from '../data/schema';
import { SITE_CONTAINER } from '../styles/container';

export default function FaqPage() {
  return (
    <>
      <PageMeta
        title="FAQ | Dedham Airport Taxi Rates, Booking & Service Areas"
        description="Answers about airport taxi rates from Dedham to Logan, flat-rate pricing, booking, vehicles, service areas and 24/7 availability."
        path="/faq"
      />
      <SchemaMarkup schema={faqSchema(faqs, '/faq', 'FAQ')} />
      <section className="py-16 max-[600px]:py-12 bg-off-white">
        <div className={`${SITE_CONTAINER} max-w-[820px]`}>
          <h1 className="font-semibold text-[38px] max-[600px]:text-[28px] text-turquoise leading-[1.2] mb-8">
            Frequently Asked Questions
          </h1>
          <div className="grid gap-6">
            {faqs.map((item) => (
              <div key={item.question}>
                <h2 className="text-[18px] font-semibold text-charcoal mb-2">{item.question}</h2>
                <p className="text-[15px] text-muted leading-[1.6]">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
