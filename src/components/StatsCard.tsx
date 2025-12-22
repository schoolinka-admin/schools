import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: string;
  description?: string;
  trendUp?: boolean;
}

export function StatsCard({ title, value, icon: Icon, trend, description, trendUp }: StatsCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
        {Icon && (
          <div className="rounded-lg bg-gray-50 p-2 text-gray-400 transition-colors group-hover:bg-primary/10 group-hover:text-primary">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      
      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-bold text-gray-900 tracking-tight">{value}</h3>
      </div>

      {(description || trend) && (
        <div className="mt-4 flex items-center gap-2 text-sm">
            {trend && (
                <span className={`inline-flex items-center gap-1 font-medium ${trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {trendUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {trend}
                </span>
            )}
            {description && <span className="text-gray-400 font-light">{description}</span>}
        </div>
      )}
    </div>
  );
}
