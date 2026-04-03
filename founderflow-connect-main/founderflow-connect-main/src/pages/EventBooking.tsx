import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { events } from "@/data/mockData";
import { CheckCircle } from "lucide-react";

const EventBooking = () => {
  const { eventId } = useParams();
  const event = events.find((e) => e.id === eventId);
  const [submitted, setSubmitted] = useState(false);

  if (!event) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-foreground">Event not found.</p>
        <Button className="mt-4" asChild><Link to="/events">Back to Events</Link></Button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="py-20">
        <div className="container max-w-lg text-center">
          <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Registration Successful!</h2>
          <p className="text-muted-foreground mb-6">You've registered for <strong>{event.name}</strong>. We'll send confirmation details to your email.</p>
          <Button asChild><Link to="/events">Browse More Events</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="py-20 bg-gradient-hero">
        <div className="container text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">Register for Event</h1>
          <p className="text-primary-foreground/80">{event.name}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-lg">
          <div className="bg-card rounded-xl p-8 shadow-card border border-border">
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" required placeholder="Enter your full name" />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" required placeholder="you@example.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" required placeholder="+91 98765 43210" />
              </div>
              <div>
                <Label>Ticket Type</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select ticket type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General - {event.price}</SelectItem>
                    <SelectItem value="vip">VIP - Premium Access</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" size="lg">
                Complete Registration
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventBooking;
