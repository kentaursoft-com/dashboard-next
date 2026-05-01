import { Card, CardContent } from "@/components/ui/card";
import { MessagesSquare } from "lucide-react";

export default function SessionsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-100 font-display">
        Sessions
      </h1>
      <Card className="bg-card/50 border-border/50">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-purple/10">
            <MessagesSquare className="w-8 h-8 text-purple" />
          </div>
          <h3 className="text-lg font-semibold text-slate-200 mb-2">
            Coming Soon
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Session history and management will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
