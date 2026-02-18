import DashboardLayout from '@/components/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, CreditCard, Activity } from 'lucide-react';
import content from '@/data/content.json';

export const metadata = {
  title: 'Dashboard',
  description: 'Your account dashboard',
};

export default function DashboardPage() {
  const businessName = content.businessName;

  // Mock stats
  const stats = [
    { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: TrendingUp },
    { title: 'Subscriptions', value: '2,350', change: '+180', icon: Users },
    { title: 'Sales', value: '12,234', change: '+19%', icon: CreditCard },
    { title: 'Active Now', value: '573', change: '+201', icon: Activity },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s an overview of your {businessName} account.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Recent Activity */}
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your recent account activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: 'New subscription', time: '2 hours ago' },
                  { action: 'Payment received', time: '5 hours ago' },
                  { action: 'User login', time: '1 day ago' },
                  { action: 'Profile updated', time: '2 days ago' },
                  { action: 'New comment', time: '3 days ago' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-primary mr-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks you might want to do</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full justify-start">View Profile</Button>
              <Button className="w-full justify-start" variant="outline">
                Update Billing
              </Button>
              <Button className="w-full justify-start" variant="outline">
                Invite Team Members
              </Button>
              <Button className="w-full justify-start" variant="outline">
                Documentation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
