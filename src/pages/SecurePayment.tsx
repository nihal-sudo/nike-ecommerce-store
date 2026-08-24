import { CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const securityFeatures = [
  {
    icon: LockKeyhole,
    title: "Encrypted checkout",
    description: "Your payment details are protected with secure encryption from checkout to confirmation.",
  },
  {
    icon: ShieldCheck,
    title: "Protected transactions",
    description: "Every transaction is reviewed through trusted payment security systems before it is approved.",
  },
  {
    icon: CreditCard,
    title: "Flexible payment options",
    description: "Pay securely with the available card and digital payment options shown at checkout.",
  },
];

const SecurePayment = () => {
  useScrollToTop();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-black text-white py-20 md:py-28">
          <div className="nike-container text-center">
            <div className="inline-flex items-center justify-center rounded-full bg-secondary p-4 mb-6">
              <LockKeyhole className="h-8 w-8 text-black" aria-hidden="true" />
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary mb-4">Shop with confidence</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-5">Secure payment</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Your payment information is encrypted and protected every time you shop with us.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="nike-container">
            <div className="grid gap-6 md:grid-cols-3">
              {securityFeatures.map(({ icon: Icon, title, description }) => (
                <Card key={title} className="border-gray-200 shadow-none">
                  <CardContent className="p-7">
                    <Icon className="h-8 w-8 text-secondary mb-6" aria-hidden="true" />
                    <h2 className="text-xl font-bold mb-3">{title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16 max-w-3xl mx-auto border-y border-gray-200 py-8">
              <h2 className="text-3xl font-bold mb-4">Before you pay</h2>
              <p className="text-muted-foreground leading-relaxed">
                Check that your order summary and delivery address are correct. We will never ask for your password or full card details by email or phone.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SecurePayment;