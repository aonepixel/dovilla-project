import { Clock, CreditCard, ShieldCheck, TrendingUp } from "lucide-react";
import { Language } from "@/data/dovilla";

interface DigitalAdvantageSectionProps {
  lang: Language;
}

export function DigitalAdvantageSection({ lang }: DigitalAdvantageSectionProps) {
  const pillars = [
    {
      icon: Clock,
      title: {
        en: "24/7 Orders Without DM Bottlenecks",
        ar: "استقبال الطلبات ٢٤/٧ بدون انتظار الرسائل",
      },
      body: {
        en: "Customers browse KWD prices, pick flavors, and check out in 45 seconds—even at 2 AM before an Eid or Diwaniya gathering.",
        ar: "يتصفح العميل الأسعار بالدينار ويختار النكهات ويطلب خلال ثوانٍ في أي وقت.",
      },
    },
    {
      icon: CreditCard,
      title: {
        en: "Instant KNET & Apple Pay Trust",
        ar: "ثقة الدفع الفوري عبر كي نت و Apple Pay",
      },
      body: {
        en: "Kuwaiti shoppers expect seamless KNET & Apple Pay checkout. Automated payment links eliminate manual bank-transfer follow-ups.",
        ar: "الدفع الإلكتروني المباشر يرفع نسبة إتمام الطلبات ويغني عن التحويلات اليدوية.",
      },
    },
    {
      icon: TrendingUp,
      title: {
        en: "Higher-Value Corporate & B2B Leads",
        ar: "جذب عقود الشركات وطلبات الجملة الكبرى",
      },
      body: {
        en: "Hotels, cafés, and corporate buyers trust a licensed digital flagship (License 1493/2026) far more than an Instagram-only profile.",
        ar: "الشركات والفنادق تفضل التعامل مع علامة تمتلك موقعاً رسمياً يعرض باقات الجملة والتخصيص.",
      },
    },
    {
      icon: ShieldCheck,
      title: {
        en: "Google Search & Kuwait SEO Ownership",
        ar: "الظهور في نتائج بحث جوجل في الكويت",
      },
      body: {
        en: "Capture high-intent searches like 'Swiss chocolate Kuwait' or 'corporate chocolate gifts Hawalli' that Instagram posts never rank for.",
        ar: "الظهور لمن يبحث في جوجل عن شوكولاتة سويسرية أو هدايا شركات في الكويت.",
      },
    },
  ];

  return (
    <section
      id="why-website"
      className="border-t border-border bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium tracking-wider text-primary">
            {lang === "en" ? "DIGITAL FLAGSHIP ADVANTAGE" : "قيمة المتجر الإلكتروني"}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            {lang === "en"
              ? "Instagram Discovers You. Your Website Closes the Sale."
              : "إنستغرام للتسويق، والموقع الإلكتروني لإتمام المبيعات."}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            {lang === "en"
              ? "With 712+ posts on @dovilla.sweet, your craft is already proven. A dedicated storefront turns every reel and story into automated retail & wholesale revenue."
              : "مع أكثر من ٧١٢ منشوراً على حسابكم، جودة دوفيلا مثبتة. الموقع يحوّل المتابعين إلى طلبات فورية وعقود شركات."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title.en}
                className="rounded-2xl border border-border bg-card p-6 space-y-3"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground leading-snug">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.body[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
