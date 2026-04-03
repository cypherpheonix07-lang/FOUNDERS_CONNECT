import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { events } from "@/data/mockData";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

const eventTypes = ["All", "Meetup", "Workshop", "Demo Day", "Summit"];

const Events = () => {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? events : events.filter((e) => e.type === filter);

  return (
    <div>
      <section className="py-20 bg-gradient-hero">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Events</h1>
          <p className="text-primary-foreground/80 text-lg">Discover, register, and join the startup community.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {eventTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === type ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((event) => (
              <div key={event.id} className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow border border-border">
                <div className="flex items-start justify-between mb-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">
                    {event.type}
                  </div>
                  <span className="text-lg font-bold text-primary">{event.price}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{event.name}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(event.date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · {event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4" />
                  <span>{event.venue}</span>
                </div>
                <p className="text-muted-foreground mb-6">{event.description}</p>
                <Button asChild>
                  <Link to={`/events/${event.id}/book`}>Register Now <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">No events found for this category.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Events;
