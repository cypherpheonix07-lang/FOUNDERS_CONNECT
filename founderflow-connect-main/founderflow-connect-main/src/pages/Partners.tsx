import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { partners } from "@/data/mockData";

const Partners = () => (
  <div>
    <section className="py-20 bg-gradient-hero">
      <div className="container text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Partners & Sponsors</h1>
        <p className="text-primary-foreground/80 text-lg">The organizations powering the Founders Connect ecosystem.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-4xl space-y-16">
        {([
          { label: "Title Sponsor", items: partners.title },
          { label: "Community Partners", items: partners.community },
          { label: "Media Partners", items: partners.media },
        ] as const).map((category) => (
          <div key={category.label}>
            <h3 className="text-xl font-semibold text-foreground text-center mb-8">{category.label}</h3>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {category.items.map((partner) => (
                <div key={partner.name} className="bg-card rounded-xl p-6 shadow-card border border-border flex items-center justify-center min-w-[180px] h-24">
                  <img src={partner.logo} alt={partner.name} className="max-h-12 max-w-[150px] object-contain" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center pt-8">
          <p className="text-muted-foreground mb-4">Interested in partnering with Founders Connect?</p>
          <Button size="lg" asChild>
            <Link to="/contact">Become a Partner</Link>
          </Button>
        </div>
      </div>
    </section>
  </div>
);

export default Partners;
