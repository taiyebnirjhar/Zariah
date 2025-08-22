"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Progress,
} from "@/components/ui/";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  DollarSign,
  Heart,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SetupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    year: new Date().getFullYear().toString(),
    zakatAmount: "",
  });

  const totalSteps = 2;
  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Save to localStorage and redirect to dashboard
      const setupData = {
        year: Number.parseInt(formData.year),
        totalZakatAmount: Number.parseFloat(formData.zakatAmount),
        setupDate: new Date().toISOString(),
        zakatEntries: [],
      };
      localStorage.setItem("zakatData", JSON.stringify(setupData));
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.push("/");
    }
  };

  const canProceed = () => {
    if (currentStep === 1) {
      return (
        formData.year &&
        Number.parseInt(formData.year) >= 2000 &&
        Number.parseInt(formData.year) <= 2099
      );
    }
    if (currentStep === 2) {
      return (
        formData.zakatAmount && Number.parseFloat(formData.zakatAmount) > 0
      );
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <Link href={"/"}>
        <header className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl text-foreground">
              ZakatFlow
            </span>
          </div>
        </header>
      </Link>

      {/* Setup Flow */}
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="font-body text-sm text-muted-foreground">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="font-body text-sm text-muted-foreground">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center pb-6">
            {currentStep === 1 && (
              <>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">
                  Which year are you tracking?
                </CardTitle>
                <CardDescription className="font-body text-base">
                  Select the year for which you want to manage your zakat
                  obligations.
                </CardDescription>
              </>
            )}
            {currentStep === 2 && (
              <>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">
                  What&apos;s your total zakat amount?
                </CardTitle>
                <CardDescription className="font-body text-base">
                  Enter the total amount of zakat you need to give for{" "}
                  {formData.year}.
                </CardDescription>
              </>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            {currentStep === 1 && (
              <div className="space-y-3">
                <Label htmlFor="year" className="font-body font-medium">
                  Year
                </Label>
                <Input
                  id="year"
                  type="number"
                  min="2000"
                  max="2099"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: e.target.value })
                  }
                  className="text-center text-lg font-body h-12 placeholder:opacity-60"
                  placeholder="Type Year"
                />
                <p className="font-body text-sm text-muted-foreground text-center">
                  Choose a year between 2000 and 2099
                </p>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-3">
                <Label htmlFor="zakatAmount" className="font-body font-medium">
                  Total Zakat Amount
                </Label>
                <Input
                  id="zakatAmount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.zakatAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, zakatAmount: e.target.value })
                  }
                  className="text-center text-lg font-body h-12 placeholder:opacity-70"
                  placeholder="Add Amount"
                />
                <p className="font-body text-sm text-muted-foreground text-center">
                  Enter the total amount you need to give as zakat for{" "}
                  {formData.year}
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-6">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex-1 font-body h-12 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {currentStep === 1 ? "Back to Home" : "Previous"}
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex-1 font-body h-12"
              >
                {currentStep === totalSteps ? "Complete Setup" : "Next Step"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="text-center mt-8">
          <p className="font-body text-sm text-muted-foreground">
            Need help calculating your zakat?{" "}
            <button
              className="text-primary hover:underline font-medium"
              onClick={() =>
                router.push("https://www.anjumanmibd.org/zakatcalcu")
              }
            >
              Learn more about zakat calculation
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
