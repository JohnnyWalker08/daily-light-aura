import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { BookOpen, Calendar, Heart, Search, ChevronRight } from "lucide-react";

const actions = [
  {
    icon: BookOpen,
    label: "Read Bible",
    description: "Continue reading",
    path: "/bible",
  },
  {
    icon: Calendar,
    label: "Reading Plans",
    description: "7-day devotionals",
    path: "/plans",
  },
  {
    icon: Search,
    label: "Search",
    description: "Find verses",
    path: "/search",
  },
  {
    icon: Heart,
    label: "Prayer Journal",
    description: "Your reflections",
    path: "/prayer",
  },
];

export const QuickActions = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {actions.map((action) => (
        <Link key={action.path} to={action.path} className="group block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Card
            className="glass-card h-full p-5 transition-colors group-hover:border-primary/40 group-hover:bg-primary/5 md:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                <action.icon className="h-5 w-5" />
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </div>
            <h3 className="mb-1 font-display font-semibold text-foreground">
              {action.label}
            </h3>
            <p className="text-sm text-muted-foreground">{action.description}</p>
          </Card>
        </Link>
      ))}
    </div>
  );
};
