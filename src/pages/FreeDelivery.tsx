import { Clock3, MapPin, PackageCheck, Truck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const deliveryDetails = [
  {
    icon: PackageCheck,
    title: "Spend $100 or more",
    description: "Free standard delivery is automatically applied to qualifying orders at checkout.",
  },
  {
    icon: MapPin,
    title: "Delivered across India",
    description: "We deliver to major cities and towns nationwide, including Mumbai, Delhi, Bangalore, and Chennai.",
  },
  {
    icon: Clock3,
    title: "Arrives in 2-5 business days",
    description: "Orders are dispatched within one business day. Rural deliveries may take a little longer.",
  },
];

const FreeDelivery = () => {
  useScrollToTop();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-black text-white py-20 md:py-28">
          <div className="nike-container text-center">
            <div className="inline-flex items-center justify-center rounded-full bg-secondary p-4 mb-6">
              <Truck className="h-8 w-8 text-black" aria-hidden="true" />
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary mb-4">Delivery made simple</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-5">Free delivery on orders over $100</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Get your Nike essentials delivered to your door anywhere in India with no standard delivery fee.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="nike-container">
            <div className="grid gap-6 md:grid-cols-3">
              {deliveryDetails.map(({ icon: Icon, title, description }) => (
                <Card key={title} className="border-gray-200 shadow-none">
                  <CardContent className="p-7">
                    <Icon className="h-8 w-8 text-secondary mb-6" aria-hidden="true" />
                    <h2 className="text-xl font-bold mb-3">{title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16 max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Delivery questions</h2>
              <div className="divide-y divide-gray-200 border-y border-gray-200">
                <div className="py-6">
                  <h3 className="font-bold mb-2">How do I qualify for free delivery?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Add eligible items worth at least $100 to your bag. The free standard delivery option will appear automatically during checkout.
                  </p>
                </div>
                <div className="py-6">
                  <h3 className="font-bold mb-2">Can I track my order?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Yes. Once your order leaves our warehouse, we will send tracking details to the email address used at checkout.
                  </p>
                </div>
                <div className="py-6">
                  <h3 className="font-bold mb-2">What if my order is under $100?</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Standard delivery is available for a $15 fee. You will always see the complete delivery cost before placing your order.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FreeDelivery;