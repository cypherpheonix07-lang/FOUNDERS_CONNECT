import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { membershipBenefits } from "@/data/mockData";
import { CheckCircle, Star } from "lucide-react";

const Membership = () => (
  <div>
    <section className="py-20 bg-gradient-hero">
      <div className="container text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">FC Annual Membership</h1>
        <p className="text-primary-foreground/80 text-lg">Your all-access pass to India's startup community.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-2xl">
        <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card border border-border text-center">
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Star className="h-4 w-4" /> Most Popular
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-2">₹999<span className="text-lg font-normal text-muted-foreground">/year</span></h2>
          <p className="text-muted-foreground mb-8">Everything you need to grow your startup network.</p>

          <div className="text-left space-y-3 mb-10">
            {membershipBenefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-secondary shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>

          <Button size="lg" className="w-full" asChild>
            <Link to="/contact">Buy Membership — ₹999</Link>
          </Button>
          <p className="text-xs text-muted-foreground mt-4">Payment integration coming soon. Contact us to purchase.</p>
        </div>

        {/* FAQ */}
        <div className="mt-16 space-y-6">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">Frequently Asked Questions</h3>
          {[
            { q: "What's included in the membership?", a: "Access to all exclusive FC events, priority networking slots with investors, private community group, monthly roundtables, and partner perks." },
            { q: "How long is the membership valid?", a: "The membership is valid for 12 months from the date of purchase." },
            { q: "Can I get a refund?", a: "We offer a full refund within 7 days of purchase if you haven't attended any exclusive events." },
            { q: "Is there a student discount?", a: "Yes! Students get 50% off. Reach out to us with your student ID for a discount code." },
          ].map((faq) => (
            <div key={faq.q} className="bg-muted rounded-xl p-6">
              <h4 className="font-semibold text-foreground mb-2">{faq.q}</h4>
              <p className="text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Membership;
