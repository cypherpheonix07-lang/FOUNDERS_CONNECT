import SectionHeading from "@/components/SectionHeading";
import { speakers } from "@/data/mockData";

const Speakers = () => (
  <div>
    <section className="py-20 bg-gradient-hero">
      <div className="container text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Speakers</h1>
        <p className="text-primary-foreground/80 text-lg">Learn from the best minds in India's startup ecosystem.</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {speakers.map((speaker) => (
            <div key={speaker.id} className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow border border-border text-center">
              <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-accent">
                <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{speaker.name}</h3>
              <p className="text-sm text-primary font-medium">{speaker.title}, {speaker.company}</p>
              <p className="text-sm text-muted-foreground mt-3">{speaker.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Speakers;
