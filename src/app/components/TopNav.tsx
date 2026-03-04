import { Bell, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";

export function TopNav() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-900">Welcome back, Sarah</h2>
      </div>

      <div className="flex items-center gap-4">
        <Badge variant="outline" className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 text-blue-700 gap-1.5 px-3 py-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">AI Insights Active</span>
        </Badge>
        
        <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full"></span>
        </button>

        <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
          <span className="text-sm font-semibold text-white">SJ</span>
        </div>
      </div>
    </header>
  );
}
