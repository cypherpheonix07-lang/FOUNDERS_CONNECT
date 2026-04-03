import SectionHeading from "@/components/SectionHeading";
import { Target, Handshake, Lightbulb } from "lucide-react";

const About = () => (
  <div>
    <section className="py-20 bg-gradient-hero">
      <div className="container text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">About Founders Connect</h1>
        <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
          A Bizsity initiative building India's most impactful startup community.
        </p>
      </div>
    </section>

    <section className="py-20">
      <div className="container max-w-4xl">
        <SectionHeading title="Who We Are" />
        <p className="text-muted-foreground leading-relaxed text-center mb-16">
          Founders Connect is a thriving ecosystem that bridges the gap between founders, investors, and the resources needed to build world-class startups from India. Founded as a Bizsity initiative, we believe that the right connection at the right time can change the trajectory of a startup forever.
        </p>

        <SectionHeading title="Our Mission" />
        <p className="text-muted-foreground leading-relaxed text-center mb-16">
          To democratize access to funding, mentorship, and networking for every ambitious founder in India — regardless of background, geography, or stage.
        </p>

        <SectionHeading title="What We Do" />
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {[
            { icon: Handshake, title: "Curated Events", desc: "From intimate meetups to large-scale demo days, we create spaces where founders meet investors." },
            { icon: Target, title: "Networking", desc: "Our community connects 5,000+ founders, investors, and mentors across India." },
            { icon: Lightbulb, title: "Funding Access", desc: "We've facilitated over ₹10Cr in funding through pitch days and investor introductions." },
          ].map((item) => (
            <div key={item.title} className="text-center p-6 rounded-xl bg-muted">
              <item.icon className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
