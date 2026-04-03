import SectionHeading from "@/components/SectionHeading";
import { investors } from "@/data/mockData";

const Investors = () => (
  <div>
    <section className="py-20 bg-gradient-hero">
      <div className="container text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Investors</h1>
        <p className="text-primary-foreground/80 text-lg">Connect with India's top angel investors and VCs.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {investors.map((investor) => (
            <div key={investor.id} className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow border border-border text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-accent">
                <img src={investor.image} alt={investor.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{investor.name}</h3>
              <p className="text-sm text-primary font-medium">{investor.firm}</p>
              <p className="text-xs text-muted-foreground mt-2">{investor.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Investors;
