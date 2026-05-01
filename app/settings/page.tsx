import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Shield, Server } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-100 font-display">
        Settings
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Auth Mode</span>
              <span className="text-xs px-2 py-1 rounded-md bg-cyan/10 text-cyan border border-cyan/20">
                Bearer Token
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Rate Limiting</span>
              <span className="text-xs px-2 py-1 rounded-md bg-green/10 text-green border border-green/20">
                Active
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Server className="w-4 h-4 text-purple" />
              Server
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Status</span>
              <span className="text-xs px-2 py-1 rounded-md bg-green/10 text-green border border-green/20">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Version</span>
              <span className="text-xs text-slate-500 font-mono">v3.0</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
