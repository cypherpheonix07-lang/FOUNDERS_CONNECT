import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Users, Calendar, Rocket, CreditCard, Plus, Trash2, Edit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const Admin = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [stats, setStats] = useState({ users: 0, events: 0, registrations: 0, members: 0, pitches: 0 });
  const [events, setEvents] = useState<any[]>([]);
  const [pitches, setPitches] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [memberships, setMemberships] = useState<any[]>([]);

  // Event form state
  const [eventForm, setEventForm] = useState({ name: "", date: "", time: "", venue: "", description: "", type: "Meetup", price: "Free" });
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventDialogOpen, setEventDialogOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate("/auth");
    }
  }, [user, isAdmin, authLoading, navigate]);

  useEffect(() => {
    if (isAdmin) fetchAll();
  }, [isAdmin]);

  const fetchAll = async () => {
    const [eventsRes, pitchesRes, regsRes, membersRes] = await Promise.all([
      supabase.from("events").select("*").order("date", { ascending: false }),
      supabase.from("pitch_submissions").select("*").order("created_at", { ascending: false }),
      supabase.from("event_registrations").select("*").order("created_at", { ascending: false }),
      supabase.from("memberships").select("*").order("created_at", { ascending: false }),
    ]);

    setEvents(eventsRes.data || []);
    setPitches(pitchesRes.data || []);
    setRegistrations(regsRes.data || []);
    setMemberships(membersRes.data || []);
    setStats({
      users: 0, // Can't count auth.users from client
      events: eventsRes.data?.length || 0,
      registrations: regsRes.data?.length || 0,
      members: membersRes.data?.length || 0,
      pitches: pitchesRes.data?.length || 0,
    });
  };

  const handleSaveEvent = async () => {
    if (editingEventId) {
      const { error } = await supabase.from("events").update(eventForm).eq("id", editingEventId);
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Event updated" });
    } else {
      const { error } = await supabase.from("events").insert(eventForm);
      if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Event created" });
    }
    setEventForm({ name: "", date: "", time: "", venue: "", description: "", type: "Meetup", price: "Free" });
    setEditingEventId(null);
    setEventDialogOpen(false);
    fetchAll();
  };

  const handleDeleteEvent = async (id: string) => {
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Event deleted" });
    fetchAll();
  };

  const startEdit = (event: any) => {
    setEventForm({ name: event.name, date: event.date, time: event.time, venue: event.venue, description: event.description || "", type: event.type, price: event.price });
    setEditingEventId(event.id);
    setEventDialogOpen(true);
  };

  if (authLoading) return <div className="min-h-[80vh] flex items-center justify-center"><p className="text-muted-foreground">Loading...</p></div>;
  if (!isAdmin) return null;

  const statCards = [
    { label: "Events", value: stats.events, icon: Calendar, color: "text-primary" },
    { label: "Registrations", value: stats.registrations, icon: Users, color: "text-secondary" },
    { label: "Members", value: stats.members, icon: CreditCard, color: "text-accent-foreground" },
    { label: "Pitches", value: stats.pitches, icon: Rocket, color: "text-destructive" },
  ];

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold text-foreground mb-8">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCards.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-6 flex items-center gap-4">
              <s.icon className={`h-8 w-8 ${s.color}`} />
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="events">
        <TabsList className="mb-6">
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="registrations">Registrations</TabsTrigger>
          <TabsTrigger value="pitches">Pitches</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
        </TabsList>

        {/* Events Tab */}
        <TabsContent value="events">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-foreground">Manage Events</h2>
            <Dialog open={eventDialogOpen} onOpenChange={setEventDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => { setEventForm({ name: "", date: "", time: "", venue: "", description: "", type: "Meetup", price: "Free" }); setEditingEventId(null); }}>
                  <Plus className="h-4 w-4 mr-1" /> Add Event
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingEventId ? "Edit Event" : "Add Event"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <Input placeholder="Event name" value={eventForm.name} onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })} />
                  <Input type="date" value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} />
                  <Input placeholder="Time (e.g. 6:00 PM - 9:00 PM)" value={eventForm.time} onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })} />
                  <Input placeholder="Venue" value={eventForm.venue} onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })} />
                  <Input placeholder="Type (Meetup, Workshop, etc.)" value={eventForm.type} onChange={(e) => setEventForm({ ...eventForm, type: e.target.value })} />
                  <Input placeholder="Price (e.g. ₹299 or Free)" value={eventForm.price} onChange={(e) => setEventForm({ ...eventForm, price: e.target.value })} />
                  <Input placeholder="Description" value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} />
                  <Button onClick={handleSaveEvent} className="w-full">{editingEventId ? "Update" : "Create"} Event</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {events.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell className="font-medium">{e.name}</TableCell>
                    <TableCell>{e.date}</TableCell>
                    <TableCell>{e.type}</TableCell>
                    <TableCell>{e.price}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => startEdit(e)}><Edit className="h-4 w-4" /></Button>
                        <Button size="sm" variant="ghost" onClick={() => handleDeleteEvent(e.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {events.length === 0 && (
                  <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No events yet</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Registrations Tab */}
        <TabsContent value="registrations">
          <h2 className="text-xl font-semibold text-foreground mb-4">Event Registrations</h2>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Ticket</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.full_name}</TableCell>
                    <TableCell>{r.email}</TableCell>
                    <TableCell>{r.phone || "-"}</TableCell>
                    <TableCell>{r.ticket_type}</TableCell>
                    <TableCell>{new Date(r.created_at).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
                {registrations.length === 0 && (
                  <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No registrations yet</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Pitches Tab */}
        <TabsContent value="pitches">
          <h2 className="text-xl font-semibold text-foreground mb-4">Pitch Submissions</h2>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Founder</TableHead>
                  <TableHead>Startup</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pitches.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.founder_name}</TableCell>
                    <TableCell>{p.startup_name}</TableCell>
                    <TableCell>{p.startup_stage}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        p.status === "approved" ? "bg-green-100 text-green-800" :
                        p.status === "rejected" ? "bg-red-100 text-red-800" :
                        "bg-yellow-100 text-yellow-800"
                      }`}>
                        {p.status}
                      </span>
                    </TableCell>
                    <TableCell>{new Date(p.created_at).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
                {pitches.length === 0 && (
                  <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No pitch submissions yet</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Members Tab */}
        <TabsContent value="members">
          <h2 className="text-xl font-semibold text-foreground mb-4">Memberships</h2>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User ID</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Expires</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {memberships.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="text-xs font-mono">{m.user_id.slice(0, 8)}...</TableCell>
                    <TableCell>{m.plan}</TableCell>
                    <TableCell>₹{m.amount}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        m.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                        {m.status}
                      </span>
                    </TableCell>
                    <TableCell>{m.expires_at ? new Date(m.expires_at).toLocaleDateString() : "-"}</TableCell>
                  </TableRow>
                ))}
                {memberships.length === 0 && (
                  <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No memberships yet</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Admin;
