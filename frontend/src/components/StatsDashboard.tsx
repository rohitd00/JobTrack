import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ApplicationStats } from '@/types/jobApplication';
import { STATUS_COLORS, STATUS_LABELS } from '@/types/jobApplication';
import { Briefcase, TrendingUp, MessageSquare, Award } from 'lucide-react';

interface StatsDashboardProps {
  stats: ApplicationStats;
}

export function StatsDashboard({ stats }: StatsDashboardProps) {
  const statCards = [
    {
      title: 'Total Applications',
      value: stats.total,
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Response Rate',
      value: `${stats.responseRate}%`,
      icon: MessageSquare,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Interview Rate',
      value: `${stats.interviewRate}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Offer Rate',
      value: `${stats.offerRate}%`,
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Card key={card.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Status Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Applications by Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {STATUS_LABELS.map((status) => {
              const count = stats.byStatus[status] || 0;
              return (
                <div
                  key={status}
                  className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className={`w-3 h-3 rounded-full ${STATUS_COLORS[status]}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground truncate">{status}</p>
                    <p className="text-lg font-semibold">{count}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
