import { Link } from "react-router";
import { MapPin, TrendingUp, AlertCircle, Sparkles } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectCardProps {
  id: string;
  title: string;
  operator: string;
  location: string;
  type: string;
  fundingProgress: number;
  targetRaise: number;
  currentRaise: number;
  projectedROI: number;
  riskRating: string;
  minInvestment: number;
  aiScore: number;
  image: string;
  imageUrl: string;
}

const projectImages: Record<string, string> = {
  "downtown-austin-development": "https://images.unsplash.com/photo-1559081541-0ad6ca7415fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb3dudG93biUyMGF1c3RpbiUyMHRleGFzJTIwYnVpbGRpbmdzfGVufDF8fHx8MTc3MjU2NjYyMXww&ixlib=rb-4.1.0&q=80&w=1080",
  "phoenix-multifamily": "https://images.unsplash.com/photo-1648160670241-1d6f5e713996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9lbml4JTIwYXJpem9uYSUyMGFwYXJ0bWVudHN8ZW58MXx8fHwxNzcyNTY2NjIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "miami-beach-luxury": "https://images.unsplash.com/photo-1572995534387-eba6a5693493?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWFtaSUyMGJlYWNoJTIwZmxvcmlkYSUyMG9jZWFufGVufDF8fHx8MTc3MjU2NjYyMnww&ixlib=rb-4.1.0&q=80&w=1080",
  "denver-multifamily": "https://images.unsplash.com/photo-1663786364368-8f9b133fcc45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW52ZXIlMjBjb2xvcmFkbyUyMGJ1aWxkaW5nc3xlbnwxfHx8fDE3NzI1NjY2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "nashville-development": "https://images.unsplash.com/photo-1698323344362-d6233034fa4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNodmlsbGUlMjB0ZW5uZXNzZWUlMjBkb3dudG93bnxlbnwxfHx8fDE3NzI1NjY2MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "seattle-apartment": "https://images.unsplash.com/photo-1707901625904-a3d2a30777f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWF0dGxlJTIwd2FzaGluZ3RvbiUyMGFwYXJ0bWVudHN8ZW58MXx8fHwxNzcyNTY2NjIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
};

const riskColors: Record<string, string> = {
  Low: "bg-green-100 text-green-700 border-green-200",
  "Low-Medium": "bg-green-100 text-green-700 border-green-200",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Medium-High": "bg-orange-100 text-orange-700 border-orange-200",
  High: "bg-red-100 text-red-700 border-red-200",
};

export function ProjectCard(props: ProjectCardProps) {
  const imgUrl = projectImages[props.image] || props.imageUrl;

  return (
    <Link to={`/investor/opportunities/${props.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
        <div className="relative h-48 overflow-hidden bg-slate-100">
          <ImageWithFallback
            src={imgUrl}
            alt={props.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 gap-1">
              <Sparkles className="w-3 h-3" />
              AI {props.aiScore}
            </Badge>
          </div>
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
              {props.type}
            </Badge>
          </div>
        </div>

        <CardContent className="p-5">
          <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
            {props.title}
          </h3>
          
          <p className="text-sm text-slate-600 mb-1">{props.operator}</p>
          <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-4">
            <MapPin className="w-4 h-4" />
            <span>{props.location}</span>
          </div>

          <div className="space-y-3 mb-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="text-slate-600">Funding Progress</span>
                <span className="font-semibold text-slate-900">{props.fundingProgress}%</span>
              </div>
              <Progress value={props.fundingProgress} className="h-2" />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>${(props.currentRaise / 1000)}K raised</span>
              <span>${(props.targetRaise / 1000)}K goal</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pb-4 mb-4 border-b border-slate-100">
            <div>
              <p className="text-xs text-slate-600 mb-1">Projected ROI</p>
              <p className="font-semibold text-emerald-700 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                {props.projectedROI}%
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-600 mb-1">Risk Rating</p>
              <Badge variant="outline" className={`${riskColors[props.riskRating]} text-xs px-2`}>
                {props.riskRating}
              </Badge>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-600">Min. Investment</p>
              <p className="font-semibold text-slate-900">${(props.minInvestment / 1000)}K</p>
            </div>
            <Badge variant="outline" className="text-blue-700 border-blue-300">
              View Details
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
