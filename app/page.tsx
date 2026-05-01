import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MessagesSquare,
  CheckCircle2,
  Clock,
  Wrench,
  Activity,
  Zap,
} from "lucide-react";

const kpis = [
  {
    label: "Active Sessions",
    value: "3",
    sub: "Running now",
    icon: MessagesSquare,
    color: "text-cyan",
    bg: "bg-cyan/10",
  },
  {
    label: "Tasks Today",
    value: "12",
    sub: "From Turso DB",
    icon: CheckCircle2,
    color: "text-purple",
    bg: "bg-purple/10",
  },
  {
    label: "Pending Actions",
    value: "5",
    sub: "Requires attention",
    icon: Clock,
    color: "text-orange",
    bg: "bg-orange/10",
  },
  {
    label: "Tools Used",
    value: "8",
    sub: "Available tools",
    icon: Wrench,
    color: "text-cyan",
    bg: "bg-cyan/10",
  },
  {
    label: "Uptime",
    value: "99.9%",
    sub: "Gateway health",
    icon: Activity,
    color: "text-green",
    bg: "bg-green/10",
  },
  {
    label: "AI Activity",
    value: "1,247",
    sub: "Tokens / 24h",
    icon: Zap,
    color: "text-purple",
    bg: "bg-purple/10",
  },
];

export default function OverviewPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-100 font-display">
          Control Center
        </h1>
        <div className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
          <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          <span className="text-xs font-medium text-cyan">Gateway Online</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={kpi.label}
              className="bg-card/50 border-border/50 backdrop-blur-sm hover:bg-card/80 transition-all cursor-default"
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-slate-400">
                    {kpi.label}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${kpi.bg}`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${kpi.color}`} />
                  </div>
                </div>
                <div className="font-mono text-2xl font-bold text-slate-100 mb-1">
                  {kpi.value}
                </div>
                <div
                  className="h-[2px] rounded-full mb-2"
                  style={{
                    background: `linear-gradient(90deg, ${kpi.color.replace("text-", "")}, transparent)`,
                  }}
                />
                <div className="text-xs text-slate-500">{kpi.sub}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <MessagesSquare className="w-4 h-4 text-cyan" />
              Recent Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center text-slate-500 text-sm py-8">
              No active sessions
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan" />
              Live Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center text-slate-500 text-sm py-8">
              No recent activity
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
