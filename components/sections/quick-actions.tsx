import { Container } from "../ui/container";
import { ArrowRight, Info, Calendar, Users } from "lucide-react";
import Link from "next/link";

const actions = [
  {
    icon: Info,
    title: "Learn More About Us",
    description: "Discover our history, mission, and the people driving our global impact.",
    href: "/about",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Calendar,
    title: "Join an Event",
    description: "Participate in upcoming summits, webinars, and public forums worldwide.",
    href: "/events",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Users,
    title: "Partner With Us",
    description: "Explore opportunities for strategic collaboration and funding.",
    href: "/contact",
    color: "bg-purple-50 text-purple-600",
  },
];

export function QuickActions() {
  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {actions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                href={action.href}
                className={`group flex items-center gap-6 p-6 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer`}
              >
                <div className={`w-14 h-14 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors flex-none`}>
                  <Icon className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {action.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
