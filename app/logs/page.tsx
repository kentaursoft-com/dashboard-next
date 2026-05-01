import { Card, CardContent } from "@/components/ui/card";
import { Terminal } from "lucide-react";

export default function LogsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-100 font-display">Logs</h1>
      <Card className="bg-card/50 border-border/50">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-red-500/10">
            <Terminal className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-slate-200 mb-2">
            Coming Soon
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Log viewer and filtering will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
