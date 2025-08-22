"use client";

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
} from "@/components/ui/";
import {
  ArrowUpRight,
  Calendar,
  Heart,
  History,
  Hourglass,
  Plus,
  Settings,
  Target,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ZakatEntry {
  id: string;
  amount: number;
  date: string;
  description: string;
  recipient?: string;
}

interface ZakatData {
  year: number;
  totalZakatAmount: number;
  setupDate: string;
  zakatEntries: ZakatEntry[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [zakatData, setZakatData] = useState<ZakatData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = localStorage.getItem("zakatData");
    if (data) {
      setZakatData(JSON.parse(data));
    } else {
      // Redirect to setup if no data found
      router.push("/setup");
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="font-body text-muted-foreground">
            Loading your zakat data...
          </p>
        </div>
      </div>
    );
  }

  if (!zakatData) {
    return null;
  }

  const totalGiven = zakatData.zakatEntries.reduce(
    (sum, entry) => sum + entry.amount,
    0
  );
  const remaining = Math.max(0, zakatData.totalZakatAmount - totalGiven);
  const progressPercentage = Math.min(
    100,
    (totalGiven / zakatData.totalZakatAmount) * 100
  );
  const isComplete = totalGiven >= zakatData.totalZakatAmount;

  const recentEntries = zakatData.zakatEntries
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const handleAddZakat = () => {
    router.push("/add-zakat");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href={"/"}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-xl text-foreground">
                Zariah
              </span>
            </div>
          </Link>
          <Button
            variant="outline"
            size="sm"
            className="font-body bg-transparent"
            onClick={() => router.push("/settings")}
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 pb-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-2">
            Your {zakatData.year} Zakat Journey
          </h1>
          <p className="font-body text-muted-foreground text-lg">
            Track your progress and manage your charitable giving with purpose.
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-heading text-lg">
                  Total Zakat
                </CardTitle>
                <Target className="w-5 h-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="font-heading font-bold text-2xl text-foreground mb-1">
                {zakatData.totalZakatAmount.toLocaleString()}
              </div>
              <p className="font-body text-sm text-muted-foreground">
                Annual obligation
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-heading text-lg">Given</CardTitle>
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="font-heading font-bold text-2xl text-primary mb-1">
                {totalGiven.toLocaleString()}
              </div>
              <p className="font-body text-sm text-muted-foreground">
                {zakatData.zakatEntries.length} contributions
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-heading text-lg">
                  Remaining
                </CardTitle>
                <Hourglass className="w-5 h-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="font-heading font-bold text-2xl text-foreground mb-1">
                {remaining.toLocaleString()}
              </div>
              <p className="font-body text-sm text-muted-foreground">
                {isComplete ? "Complete!" : "Left to give"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="border-0 shadow-sm mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-heading text-xl">
                  Progress Overview
                </CardTitle>
                <CardDescription className="font-body">
                  You&apos;ve completed {Math.round(progressPercentage)}% of
                  your {zakatData.year} zakat
                </CardDescription>
              </div>
              {isComplete && (
                <Badge className="bg-primary/10 text-primary border-primary/20 font-body">
                  Complete
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Progress value={progressPercentage} className="h-3" />
              <div className="flex justify-between text-sm font-body text-muted-foreground">
                <span>0</span>
                <span>{zakatData.totalZakatAmount.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions & Recent History */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading text-xl">
                Quick Actions
              </CardTitle>
              <CardDescription className="font-body">
                Manage your zakat contributions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleAddZakat}
                className="w-full font-body h-12 text-base"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Zakat Entry
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="font-body bg-transparent">
                  <Calendar className="w-4 h-4 mr-2" />
                  View Calendar
                </Button>
                <Button variant="outline" className="font-body bg-transparent">
                  <History className="w-4 h-4 mr-2" />
                  Full History
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent History */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-heading text-xl">
                    Recent Contributions
                  </CardTitle>
                  <CardDescription className="font-body">
                    Your latest zakat entries
                  </CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="font-body">
                  View All
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {recentEntries.length > 0 ? (
                <div className="space-y-4">
                  {recentEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                    >
                      <div>
                        <p className="font-body font-medium text-foreground">
                          {entry.description || "Zakat Contribution"}
                        </p>
                        <p className="font-body text-sm text-muted-foreground">
                          {new Date(entry.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-heading font-semibold text-primary">
                          {entry.amount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                    <History className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="font-body text-muted-foreground mb-4">
                    No contributions yet
                  </p>
                  <Button
                    onClick={handleAddZakat}
                    size="sm"
                    className="font-body"
                  >
                    Add Your First Entry
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
