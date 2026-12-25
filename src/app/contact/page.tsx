import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Email ${SITE.name}.`,
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="mt-1 text-sm text-muted-foreground">Email is the best way to reach me.</p>
      <Button asChild size="lg" className="mt-6 rounded-2xl">
        <a href={`mailto:${SITE.email}`}>
          <Mail className="h-5 w-5" /> {SITE.email}
        </a>
      </Button>
    </section>
  );
}
