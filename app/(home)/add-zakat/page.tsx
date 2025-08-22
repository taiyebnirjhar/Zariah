"use client";

import type React from "react";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Textarea,
} from "@/components/ui/";
import {
  ArrowLeft,
  Calendar,
  Check,
  DollarSign,
  FileText,
  Heart,
  Plus,
  User,
} from "lucide-react";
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

export default function AddZakatPage() {
  const router = useRouter();
  const [zakatData, setZakatData] = useState<ZakatData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    amount: "",
    date: new Date().toISOString().split("T")[0],
    description: "",
    recipient: "",
  });

  useEffect(() => {
    const data = localStorage.getItem("zakatData");
    if (data) {
      setZakatData(JSON.parse(data));
    } else {
      router.push("/setup");
    }
    setLoading(false);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zakatData || !canSubmit()) return;

    setSaving(true);

    // Create new zakat entry
    const newEntry: ZakatEntry = {
      id: Date.now().toString(),
      amount: Number.parseFloat(formData.amount),
      date: formData.date,
      description: formData.description || "Zakat Contribution",
      recipient: formData.recipient || undefined,
    };

    // Update zakat data
    const updatedData = {
      ...zakatData,
      zakatEntries: [...zakatData.zakatEntries, newEntry],
    };

    // Save to localStorage
    localStorage.setItem("zakatData", JSON.stringify(updatedData));

    // Simulate saving delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSaving(false);
    router.push("/dashboard");
  };

  const canSubmit = () => {
    return (
      formData.amount && Number.parseFloat(formData.amount) > 0 && formData.date
    );
  };

  const handleBack = () => {
    router.push("/dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          <p className="font-body text-muted-foreground">Loading...</p>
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-xl text-foreground">
            Zariah
          </span>
        </div>
      </header>

      {/* Add Zakat Form */}
      <main className="container mx-auto px-4 pb-8 ">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="font-body mb-4 -ml-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-2">
            Add Zakat Entry
          </h1>
          <p className="font-body text-muted-foreground text-lg">
            Record your charitable contribution for {zakatData.year}.
          </p>
        </div>

        {/* Progress Summary */}
        <Card className="border-0 shadow-sm mb-8 bg-primary/5">
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="font-body text-sm text-muted-foreground mb-1">
                  Remaining
                </p>
                <p className="font-heading font-bold text-xl text-foreground">
                  {remaining.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="font-body text-sm text-muted-foreground mb-1">
                  Total Given
                </p>
                <p className="font-heading font-bold text-xl text-primary">
                  {totalGiven.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Entry Form */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="font-heading text-2xl text-center">
              New Contribution
            </CardTitle>
            <CardDescription className="font-body text-base text-center">
              Enter the details of your zakat contribution below.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Amount */}
              <div className="space-y-2">
                <Label
                  htmlFor="amount"
                  className="font-body font-medium flex items-center gap-2"
                >
                  <DollarSign className="w-4 h-4 text-primary" />
                  Amount *
                </Label>
                <Input
                  id="amount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="text-lg font-body h-12 placeholder:opacity-70"
                  placeholder="Add Amount"
                  required
                />
              </div>

              {/* Date */}
              <div className="space-y-2">
                <Label
                  htmlFor="date"
                  className="font-body font-medium flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-primary" />
                  Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="font-body h-12"
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label
                  htmlFor="description"
                  className="font-body font-medium flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-primary" />
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="font-body min-h-[100px] resize-none"
                  placeholder="e.g., Monthly zakat contribution, Emergency relief fund, Local mosque donation..."
                />
                <p className="font-body text-sm text-muted-foreground">
                  Optional: Add a note about this contribution
                </p>
              </div>

              {/* Recipient */}
              <div className="space-y-2">
                <Label
                  htmlFor="recipient"
                  className="font-body font-medium flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-primary" />
                  Recipient
                </Label>
                <Input
                  id="recipient"
                  type="text"
                  value={formData.recipient}
                  onChange={(e) =>
                    setFormData({ ...formData, recipient: e.target.value })
                  }
                  className="font-body h-12"
                  placeholder="e.g., Local Mosque, Charity Organization, Individual..."
                />
                <p className="font-body text-sm text-muted-foreground">
                  Optional: Who received this contribution
                </p>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <Button
                  type="submit"
                  disabled={!canSubmit() || saving}
                  className="w-full font-body h-12 text-base"
                >
                  {saving ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                      Saving Entry...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Add Zakat Entry
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="text-center mt-8">
          <p className="font-body text-sm text-muted-foreground">
            All entries are stored locally on your device for privacy and
            security.
          </p>
        </div>
      </main>
    </div>
  );
}
