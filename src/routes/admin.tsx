import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import type { User } from "@supabase/supabase-js";
import { LogOut, Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { getAdminEnquiries, updateEnquiryStatus } from "@/lib/enquiries.functions";
import type { EnquiryStatus } from "@/lib/enquiry-schema";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Enquiries Admin | Craft Brio" },
      { name: "description", content: "Secure Craft Brio enquiries inbox." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Craft Brio Admin" },
      { property: "og:description", content: "Secure Craft Brio enquiries inbox." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const queryClient = useQueryClient();
  const loadEnquiries = useServerFn(getAdminEnquiries);
  const updateStatus = useServerFn(updateEnquiryStatus);
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setUser(data.session?.user ?? null);
      setAuthChecked(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthChecked(true);
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const enquiriesQuery = useQuery({
    queryKey: ["admin-enquiries"],
    queryFn: () => loadEnquiries(),
    enabled: Boolean(user),
    retry: false,
  });
  const statusMutation = useMutation({
    mutationFn: (input: { id: string; status: EnquiryStatus }) => updateStatus({ data: input }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] }),
  });

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError("Could not sign in. Check your email and password.");
    setAuthBusy(false);
  }

  if (!authChecked) {
    return <div className="container-x py-24 text-center text-sm text-muted-foreground">Checking admin access…</div>;
  }

  if (!user) {
    return (
      <section className="container-x flex justify-center py-16 md:py-24">
        <div className="w-full max-w-md border border-border bg-card p-6 md:p-8">
          <p className="eyebrow text-accent">Craft Brio admin</p>
          <h1 className="mt-3 text-4xl">Enquiries inbox</h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">Sign in with an approved admin account to view and manage website enquiries.</p>
          <form onSubmit={signIn} className="mt-8 space-y-5">
            <div>
              <Label htmlFor="admin-email">Email</Label>
              <Input id="admin-email" type="email" autoComplete="email" required className="mt-2" value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <div>
              <Label htmlFor="admin-password">Password</Label>
              <Input id="admin-password" type="password" autoComplete="current-password" required className="mt-2" value={password} onChange={(event) => setPassword(event.target.value)} />
            </div>
            {authError ? <p role="alert" className="text-sm text-destructive">{authError}</p> : null}
            <Button type="submit" disabled={authBusy} className="w-full bg-primary text-primary-foreground">{authBusy ? "Signing in…" : "Sign in"}</Button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="container-x py-10 md:py-16">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <p className="eyebrow text-accent">Craft Brio admin</p>
          <h1 className="mt-3 text-4xl md:text-6xl">Enquiries inbox</h1>
          <p className="mt-2 truncate text-sm text-muted-foreground">{user.email}</p>
        </div>
        <Button variant="outline" onClick={() => void supabase.auth.signOut()}><LogOut className="h-4 w-4" /> Sign out</Button>
      </div>

      {enquiriesQuery.isLoading ? <p className="mt-12 text-sm text-muted-foreground">Loading enquiries…</p> : null}
      {enquiriesQuery.isError ? (
        <div className="mt-10 border border-border bg-card p-8 text-center">
          <h2 className="text-3xl">Admin access is not assigned</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted-foreground">This account is signed in, but it does not have permission to view enquiries. Use an approved Craft Brio admin account.</p>
        </div>
      ) : null}
      {enquiriesQuery.data ? (
        <>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              ["Total", enquiriesQuery.data.length],
              ["New", enquiriesQuery.data.filter((item) => item.status === "new").length],
              ["Contacted", enquiriesQuery.data.filter((item) => item.status === "contacted").length],
            ].map(([label, value]) => (
              <div key={label} className="border border-border bg-card p-4 text-center">
                <p className="font-serif text-3xl">{value}</p>
                <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
          {enquiriesQuery.data.length === 0 ? (
            <div className="mt-8 border border-border bg-card p-12 text-center">
              <h2 className="text-3xl">No enquiries yet</h2>
              <p className="mt-3 text-sm text-muted-foreground">New website quote and contact submissions will appear here.</p>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {enquiriesQuery.data.map((enquiry) => (
                <article key={enquiry.id} className="border border-border bg-card p-5 md:p-6">
                  <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_180px]">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-secondary px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-secondary-foreground">{enquiry.enquiry_type}</span>
                        <span className="text-xs text-muted-foreground">{new Date(enquiry.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
                      </div>
                      <h2 className="mt-3 text-3xl">{enquiry.product_name || "General website enquiry"}</h2>
                      <p className="mt-2 text-sm font-semibold">{enquiry.name}{enquiry.company ? ` · ${enquiry.company}` : ""}</p>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <a className="inline-flex items-center gap-2 hover:text-accent" href={`mailto:${enquiry.email}`}><Mail className="h-4 w-4" />{enquiry.email}</a>
                        {enquiry.phone ? <a className="inline-flex items-center gap-2 hover:text-accent" href={`tel:${enquiry.phone}`}><Phone className="h-4 w-4" />{enquiry.phone}</a> : null}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                        {enquiry.country ? <span>Country: {enquiry.country}</span> : null}
                        {enquiry.quantity ? <span>Quantity: {enquiry.quantity}</span> : null}
                      </div>
                      <p className="mt-4 whitespace-pre-wrap border-t border-border pt-4 text-sm leading-7 text-muted-foreground">{enquiry.message}</p>
                    </div>
                    <div>
                      <Label>Status</Label>
                      <Select
                        value={enquiry.status}
                        onValueChange={(value) => statusMutation.mutate({ id: enquiry.id, status: value as EnquiryStatus })}
                        disabled={statusMutation.isPending}
                      >
                        <SelectTrigger className="mt-2 w-full"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="contacted">Contacted</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}
