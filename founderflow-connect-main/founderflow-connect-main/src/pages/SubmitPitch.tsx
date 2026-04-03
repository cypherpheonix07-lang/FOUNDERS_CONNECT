import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Rocket } from "lucide-react";

const SubmitPitch = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="py-20">
        <div className="container max-w-lg text-center">
          <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Pitch Submitted!</h2>
          <p className="text-muted-foreground">Our team will review your submission and get back to you within 5 business days.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="py-20 bg-gradient-hero">
        <div className="container text-center">
          <Rocket className="h-12 w-12 text-primary-foreground mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Submit Your Pitch</h1>
          <p className="text-primary-foreground/80 text-lg">Get your startup in front of India's top investors.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-lg">
          <div className="bg-card rounded-xl p-8 shadow-card border border-border">
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
              <div>
                <Label htmlFor="founderName">Founder Name</Label>
                <Input id="founderName" required placeholder="Your full name" />
              </div>
              <div>
                <Label htmlFor="startupName">Startup Name</Label>
                <Input id="startupName" required placeholder="Your startup name" />
              </div>
              <div>
                <Label htmlFor="website">Website URL</Label>
                <Input id="website" type="url" placeholder="https://yourstartup.com" />
              </div>
              <div>
                <Label htmlFor="pitchDeck">Pitch Deck Link</Label>
                <Input id="pitchDeck" placeholder="Google Drive or Docsend link" />
              </div>
              <div>
                <Label>Startup Stage</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select stage" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="idea">Idea Stage</SelectItem>
                    <SelectItem value="mvp">MVP</SelectItem>
                    <SelectItem value="early">Early Traction</SelectItem>
                    <SelectItem value="growth">Growth Stage</SelectItem>
                    <SelectItem value="scale">Scale-up</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="description">Brief Description</Label>
                <Textarea id="description" required placeholder="Tell us about your startup in 2-3 sentences..." rows={4} />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Submit Pitch
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SubmitPitch;
