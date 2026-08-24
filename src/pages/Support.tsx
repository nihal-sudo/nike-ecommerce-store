import { Clock3, Headphones, Mail, MessageCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const supportOptions = [
  {
    icon: MessageCircle,
    title: "Live chat",
    description: "Chat with our support team for quick help with orders, products, and delivery.",
  },
  {
    icon: Mail,
    title: "Email support",
    description: "Send us the details of your question and our team will get back to you as soon as possible.",
  },
  {
    icon: Clock3,
    title: "Always available",
    description: "Our support team is here 24 hours a day, 7 days a week, including weekends and holidays.",
  },
];

const Support = () => {
  useScrollToTop();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-black text-white py-20 md:py-28">
          <div className="nike-container text-center">
            <div className="inline-flex items-center justify-center rounded-full bg-secondary p-4 mb-6">
              <Headphones className="h-8 w-8 text-black" aria-hidden="true" />
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary mb-4">Here when you need us</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-5">24/7 support</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Get expert help whenever you need it, from choosing the right pair to tracking your order.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="nike-container">
            <div className="grid gap-6 md:grid-cols-3">
              {supportOptions.map(({ icon: Icon, title, description }) => (
                <Card key={title} className="border-gray-200 shadow-none">
                  <CardContent className="p-7">
                    <Icon className="h-8 w-8 text-secondary mb-6" aria-hidden="true" />
                    <h2 className="text-xl font-bold mb-3">{title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16 text-center">
              <h2 className="text-3xl font-bold mb-4">Need more help?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                Visit our contact page to send a message to the team, or check your order status for the latest delivery update.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="/contact" className="inline-flex items-center rounded-md bg-black px-6 py-3 font-semibold text-white hover:bg-secondary hover:text-black transition-colors">
                  Contact us
                </a>
                <a href="/order-status" className="inline-flex items-center rounded-md border border-black px-6 py-3 font-semibold text-black hover:bg-black hover:text-white transition-colors">
                  Order status
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Support;