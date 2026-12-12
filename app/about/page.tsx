import type { Metadata } from "next";
import Link from "next/link";
import sites from "@neup/logica/sites";
import { Card, CardContent } from "@neup/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Property in Nepal's mission, vision, CEO message, and real estate process.",
};

const howItWorks = [
  {
    title: "Listing Property",
    description:
      "Share your property details and documents. We verify the information and prepare a listing that highlights its strengths.",
  },
  {
    title: "Property Evaluation",
    description:
      "We consider location, condition, and market demand to help set a fair, competitive price.",
  },
  {
    title: "Meet Agent and Friends",
    description:
      "Our agents guide you through each step, with legal and financial support available when needed.",
  },
  {
    title: "Marketing",
    description:
      "We share listings online and with our buyer network to reach the right people.",
  },
  {
    title: "Client Visits and Convincing",
    description:
      "We coordinate viewings, present the property, and answer buyer questions.",
  },
  {
    title: "Buyer-Seller Meeting",
    description:
      "We bring both sides together, support negotiations, and keep communication clear.",
  },
  {
    title: "Close The Deal",
    description:
      "We help coordinate paperwork, legal steps, and payment through closing.",
  },
] as const;

type TeamMember = {
  name: string;
  role: string;
  image: string;
};

// Gets a small, consistent preview of the live team directory.
async function getTeamPreview(): Promise<TeamMember[]> {
  try {
    const response = await sites().people.members.get();
    const members = Array.isArray(response.body.data) ? response.body.data : [];

    return members.slice(0, 4).map((member) => ({
      name: member.name,
      role: member.role,
      image: member.displayImage ?? "",
    }));
  } catch {
    return [];
  }
}

// Renders the About page sections and a four-person team preview.
export default async function AboutPage() {
  const teamMembers = await getTeamPreview();

  return (
    <>
      <section className="mx-auto grid w-full max-w-[1440px] gap-8 px-6 pb-12 pt-10 sm:px-8 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12 md:pb-16 lg:px-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            Building trust in Nepal&apos;s real estate market
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            We bring expertise, care, and local knowledge to every property
            journey. Our goal is to create lasting value for clients, employees,
            and the communities we serve.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            From compact city apartments to family homes, we help people find
            the right place to live and invest.
          </p>
        </div>
        <img
          src="/customer.jpeg"
          alt="A home interior representing the places we help people find"
          width={1200}
          height={800}
          fetchPriority="high"
          className="h-56 w-full rounded-2xl object-cover sm:h-72 md:h-80"
        />
      </section>

      <section className="bg-[#eef4fb]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-6 py-10 sm:px-8 md:grid-cols-2 md:gap-14 md:py-12 lg:px-12">
          <article>
            <p className="max-w-xl text-lg font-medium leading-8 text-slate-800">
              “To enthusiastically serve our clients by providing tenants with
              homes and workplaces that they can be proud of.”
            </p>
          </article>
          <article>
            <p className="max-w-xl text-lg font-medium leading-8 text-slate-800">
              “To adapt and evolve to continue to offer beyond expectation
              service and results, through creative thinking, leadership,
              initiative, respect and passion.”
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-8 md:py-14 lg:px-12">
        <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr] md:gap-10">
          <div className="overflow-hidden rounded-2xl bg-slate-100">
            <img
              src="/logo.png"
              alt="Property in Nepal"
              width={800}
              height={800}
              loading="lazy"
              className="h-48 w-full object-contain p-8 md:h-full"
            />
          </div>
          <article className="flex flex-col justify-center border-l-2 border-brand py-1 pl-5 sm:pl-7">
            <h2 className="mb-4 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
              A message from our CEO
            </h2>
            <p className="max-w-3xl text-base leading-7 text-slate-700">
              As CEO of Property in Nepal, I am grateful you chose us as your
              trusted real estate partner. We have grown through strong values,
              solid culture, and long-standing relationships. We welcome buyers
              and sellers to experience professional, reliable guidance as they
              explore real estate opportunities, investment potential, and the
              right family home.
            </p>
            <div className="mt-5 border-t border-slate-200 pt-3">
              <p className="font-semibold text-slate-950">Mr. Ramesh Barudi</p>
              <p className="text-sm text-slate-600">CEO &amp; Founder</p>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-[#f5f8fc]">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-8 md:py-14 lg:px-12">
          <div>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              A clear path from listing to closing
            </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                Our team supports you at every step, from preparing a property
                to completing a confident sale or purchase.
              </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {howItWorks.map((step, index) => (
              <Card
                key={step.title}
                className="rounded-2xl border-0 bg-white text-slate-950 shadow-none transition-colors hover:bg-white/80"
              >
                <CardContent className="p-4">
                  <p className="text-sm font-semibold text-brand-deep">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-8 md:py-14 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              Meet the people behind Property in Nepal
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Get to know the people bringing local knowledge and personal care
              to every property journey.
            </p>
          </div>
        </div>
        {teamMembers.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
            {teamMembers.map((member, index) => (
              <article key={member.name}>
                <div className="overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={member.image || "/logo.png"}
                    alt={member.name}
                    width={640}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[4/4.5] w-full object-cover object-top ${member.image ? "" : "bg-white object-contain p-10 opacity-50"}`}
                  />
                </div>
                {index === 3 ? (
                  <Link
                    href="/about/team"
                    className="group mt-3 inline-flex items-center gap-2 font-semibold text-brand-deep"
                  >
                    <span>View more</span>
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <>
                    <h3 className="mt-3 font-semibold text-slate-950">{member.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{member.role}</p>
                  </>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-sm text-slate-600">
            Our team profiles are being updated. {" "}
            <Link href="/about/team" className="font-semibold text-brand-deep underline">
              View more
            </Link>
          </p>
        )}
      </section>
    </>
  );
}
