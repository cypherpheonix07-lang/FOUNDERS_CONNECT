import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { events, speakers, membershipBenefits } from "@/data/mockData";
import { Calendar, MapPin, Users, Rocket, Star, ArrowRight, CheckCircle } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="container relative z-10 py-20">
          <div className="max-w-3xl animate-fade-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Connecting Founders, Investors & Opportunities 🚀
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl">
              India's most vibrant startup community bringing together visionary founders, angel investors, and growth opportunities under one roof.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/events">Join Event</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/submit-pitch">Submit Pitch</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/membership">Get Membership</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "5,000+", label: "Community Members" },
              { icon: Calendar, value: "50+", label: "Events Hosted" },
              { icon: Rocket, value: "200+", label: "Startups Connected" },
              { icon: Star, value: "₹10Cr+", label: "Funding Facilitated" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title="About Founders Connect" subtitle="We're building India's most impactful startup community — one connection at a time." />
          <div className="max-w-3xl mx-auto text-center text-muted-foreground leading-relaxed">
            <p>
              Founders Connect is a Bizsity initiative that bridges the gap between ambitious founders and the investors, mentors, and resources they need. Through curated events, pitch days, and an exclusive membership community, we enable startups to grow faster and smarter.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-muted">
        <div className="container">
          <SectionHeading title="Upcoming Events" subtitle="Don't miss out on your next big opportunity." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0, 3).map((event) => (
              <div key={event.id} className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow border border-border">
                <div className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold mb-4">
                  {event.type}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{event.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4" />
                  <span>{event.venue}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-5 line-clamp-2">{event.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{event.price}</span>
                  <Button size="sm" asChild>
                    <Link to="/events">Register <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Speakers */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title="Featured Speakers" subtitle="Learn from the best minds in the Indian startup ecosystem." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {speakers.slice(0, 4).map((speaker) => (
              <div key={speaker.id} className="text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-accent group-hover:ring-primary transition-all">
                  <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <h3 className="font-semibold text-foreground">{speaker.name}</h3>
                <p className="text-sm text-muted-foreground">{speaker.title}</p>
                <p className="text-xs text-primary mt-1">{speaker.company}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/speakers">View All Speakers</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              FC Annual Membership @ ₹999
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Unlock exclusive access to events, investors, and a thriving founder community.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto mb-10 text-left">
              {membershipBenefits.slice(0, 6).map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-primary-foreground/90 text-sm">
                  <CheckCircle className="h-4 w-4 shrink-0 text-secondary" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
            <Button variant="hero" size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90" asChild>
              <Link to="/membership">Get Membership →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title="Our Partners" subtitle="Backed by industry leaders and community builders." />
          <div className="flex flex-wrap items-center justify-center gap-10 opacity-70 grayscale hover:grayscale-0 transition-all">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 w-32 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-sm font-medium">
                Partner {i + 1}
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" asChild>
              <Link to="/partners">Become a Partner</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
