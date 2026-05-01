import { Card, CardContent } from "@/components/ui/card";
import { Layers } from "lucide-react";

export default function ModelsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 font-display">
            AI Models
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            14 models configured across 5 providers
          </p>
        </div>
        <span className="text-xs px-4 py-2 rounded-full bg-gradient-to-r from-cyan/10 to-transparent border border-cyan/20 text-cyan">
          opencode-go subscription
        </span>
      </div>
      <Card className="bg-card/50 border-border/50">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-purple/10">
            <Layers className="w-8 h-8 text-purple" />
          </div>
          <h3 className="text-lg font-semibold text-slate-200 mb-2">
            Coming Soon
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Model configuration interface will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
