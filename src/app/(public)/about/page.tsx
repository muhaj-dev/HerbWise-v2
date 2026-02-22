import { ArrowRight, BookOpen, Microscope, TreeDeciduous } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "500+", label: "Botanicals Cataloged" },
  { value: "100%", label: "Ethically Sourced" },
];

const traditions = [
  {
    icon: BookOpen,
    title: "Ancient Wisdom",
    description:
      "Drawing from texts dating back to the 16th century, we revive lost remedies that have stood the test of time, ensuring the old ways are not forgotten.",
  },
  {
    icon: Microscope,
    title: "Modern Science",
    description:
      "We validate traditional claims with current phytochemical research. Our team collaborates with botanists to verify potency and safety.",
  },
  {
    icon: TreeDeciduous,
    title: "Earth Stewardship",
    description:
      "We believe in reciprocity. A portion of all our proceeds goes directly to regenerating native plant habitats and supporting organic farmers.",
  },
];

const team = [
  {
    name: "Dr. Sarah Chen",
    role: "Lead Botanist & PhD",
    description:
      "Specializes in Traditional Chinese Medicine and native flora identification.",
    initials: "SC",
  },
  {
    name: "Marcus Thorne",
    role: "Clinical Herbalist",
    description:
      "Expert in Western Herbalism with 20 years of clinical practice.",
    initials: "MT",
  },
  {
    name: "Elara Vance",
    role: "Holistic Nutritionist",
    description:
      "Focuses on food as medicine and integrating herbs into daily meals.",
    initials: "EV",
  },
  {
    name: "James Wilson",
    role: "Master Gardener",
    description:
      "Oversees our medicinal gardens and sustainable harvesting practices.",
    initials: "JW",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 right-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Rooted in Nature,{" "}
              <span className="gradient-text">Guided by Tradition</span>
            </h1>
            <p className="text-lg text-dark-300 max-w-2xl mx-auto">
              We bridge the gap between ancient herbal wisdom and modern wellness,
              cultivating a deeper connection with the healing power of plants.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
            <h3 className="text-lg text-primary font-medium">
              Preserving the sanctity of plant medicine for future generations.
            </h3>
            <p className="text-dark-400 leading-relaxed">
              At HerbalWisdom, we believe that the earth provides everything we
              need to heal. Our mission is to catalogue, preserve, and share the
              knowledge of traditional herbalism that has been passed down through
              centuries.
            </p>
            <p className="text-dark-400 leading-relaxed">
              We are committed to ethical sourcing, sustainability, and education.
              Every remedy we feature is backed by both historical usage and
              contemporary understanding, ensuring you have safe, effective natural
              options for your wellbeing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-surface-border bg-surface p-8 text-center hover-lift"
              >
                <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="mt-2 text-sm text-dark-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Tradition */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Our Tradition</h2>
          <p className="mt-3 text-dark-400 max-w-xl mx-auto">
            Founded on the principles of Western Herbalism and Ayurveda, our
            practice respects the lineages that came before us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {traditions.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-surface-border bg-surface p-8 space-y-4 hover-lift"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm text-dark-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Herbalists */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white">Our Team</h2>
            <h3 className="mt-2 text-lg text-primary font-medium">
              Meet the Herbalists
            </h3>
            <p className="mt-2 text-dark-400 max-w-xl">
              Our collective includes certified clinical herbalists, botanists, and
              holistic practitioners dedicated to your health journey.
            </p>
          </div>
          <Button variant="ghost" className="hidden md:inline-flex">
            View all experts <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-xl border border-surface-border bg-surface p-6 text-center space-y-4 hover-lift"
            >
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 flex items-center justify-center">
                <span className="text-xl font-bold text-primary">
                  {member.initials}
                </span>
              </div>
              <div>
                <h4 className="font-bold text-white">{member.name}</h4>
                <p className="text-xs text-primary">{member.role}</p>
              </div>
              <p className="text-xs text-dark-400 leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Begin Your Journey CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl border border-surface-border bg-gradient-to-br from-surface-light to-surface p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-primary/5 blur-2xl" />

          <div className="relative space-y-6 max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Begin Your Journey With Us
            </h2>
            <p className="text-dark-400">
              Whether you seek a specific remedy or wish to learn the art of
              herbalism, our door is always open.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg">Browse Remedies</Button>
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

