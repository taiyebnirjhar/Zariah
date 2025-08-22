/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Separator,
} from "@/components/ui/";
import { useZakatData } from "@/hooks/use-zakat-data";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Database,
  Download,
  Heart,
  RefreshCw,
  Shield,
  Trash2,
  Upload,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SettingsPage() {
  const router = useRouter();
  const { data, stats, exportData, importData, clearAllData, reload } =
    useZakatData();
  const [importFile, setImportFile] = useState<File | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleBack = () => {
    router.push("/dashboard");
  };

  const handleExport = () => {
    try {
      const jsonData = exportData();
      if (!jsonData) {
        setMessage({ type: "error", text: "No data to export" });
        return;
      }

      const blob = new Blob([jsonData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `zakat-data-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setMessage({ type: "success", text: "Data exported successfully" });
    } catch (error) {
      setMessage({ type: "error", text: "Failed to export data" });
    }
  };

  const handleImport = async () => {
    if (!importFile) return;

    try {
      const text = await importFile.text();
      const success = importData(text);

      if (success) {
        setMessage({ type: "success", text: "Data imported successfully" });
        setImportFile(null);
        reload();
      } else {
        setMessage({
          type: "error",
          text: "Failed to import data - invalid format",
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: "Failed to read import file" });
    }
  };

  const handleClearData = () => {
    if (clearAllData()) {
      setMessage({ type: "success", text: "All data cleared successfully" });
      setShowClearConfirm(false);
      router.push("/");
    } else {
      setMessage({ type: "error", text: "Failed to clear data" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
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

      {/* Settings */}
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
            Settings
          </h1>
          <p className="font-body text-muted-foreground text-lg">
            Manage your data and application preferences.
          </p>
        </div>

        {/* Message */}
        {message && (
          <Card
            className={`border-0 shadow-sm mb-6 ${message.type === "success" ? "bg-primary/5" : "bg-destructive/5"}`}
          >
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                {message.type === "success" ? (
                  <CheckCircle className="w-5 h-5 text-primary" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                )}
                <p className="font-body text-sm">{message.text}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Data Overview */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading text-xl flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                Data Overview
              </CardTitle>
              <CardDescription className="font-body">
                Current status of your zakat data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {data && stats ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-body text-sm text-muted-foreground">
                        Year
                      </p>
                      <p className="font-heading font-semibold">{data.year}</p>
                    </div>
                    <div>
                      <p className="font-body text-sm text-muted-foreground">
                        Entries
                      </p>
                      <p className="font-heading font-semibold">
                        {stats.entryCount}
                      </p>
                    </div>
                    <div>
                      <p className="font-body text-sm text-muted-foreground">
                        Total Zakat
                      </p>
                      <p className="font-heading font-semibold">
                        ${stats.totalZakat.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="font-body text-sm text-muted-foreground">
                        Progress
                      </p>
                      <p className="font-heading font-semibold">
                        {Math.round(stats.progressPercentage)}%
                      </p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">
                      Status
                    </span>
                    <Badge
                      className={
                        stats.isComplete
                          ? "bg-primary/10 text-primary border-primary/20"
                          : "bg-muted"
                      }
                    >
                      {stats.isComplete ? "Complete" : "In Progress"}
                    </Badge>
                  </div>
                </>
              ) : (
                <p className="font-body text-muted-foreground">
                  No data available
                </p>
              )}
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading text-xl flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Data Management
              </CardTitle>
              <CardDescription className="font-body">
                Export, import, and manage your data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Export */}
              <div>
                <Label className="font-body font-medium">Export Data</Label>
                <p className="font-body text-sm text-muted-foreground mb-2">
                  Download your zakat data as a JSON file
                </p>
                <Button
                  onClick={handleExport}
                  variant="outline"
                  className="w-full font-body bg-transparent"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
              </div>

              <Separator />

              {/* Import */}
              <div>
                <Label className="font-body font-medium">Import Data</Label>
                <p className="font-body text-sm text-muted-foreground mb-2">
                  Upload a previously exported JSON file
                </p>
                <div className="space-y-2">
                  <Input
                    type="file"
                    accept=".json"
                    onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                    className="font-body"
                  />
                  <Button
                    onClick={handleImport}
                    disabled={!importFile}
                    variant="outline"
                    className="w-full font-body bg-transparent"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Import Data
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Refresh */}
              <div>
                <Label className="font-body font-medium">Refresh Data</Label>
                <p className="font-body text-sm text-muted-foreground mb-2">
                  Reload data from storage
                </p>
                <Button
                  onClick={reload}
                  variant="outline"
                  className="w-full font-body bg-transparent"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Danger Zone */}
        <Card className="border-destructive/20 shadow-sm mt-6">
          <CardHeader>
            <CardTitle className="font-heading text-xl flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Danger Zone
            </CardTitle>
            <CardDescription className="font-body">
              Irreversible actions that will permanently delete your data
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!showClearConfirm ? (
              <Button
                onClick={() => setShowClearConfirm(true)}
                variant="destructive"
                className="font-body"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Data
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                  <p className="font-body text-sm text-destructive font-medium mb-2">
                    Are you absolutely sure?
                  </p>
                  <p className="font-body text-sm text-muted-foreground">
                    This will permanently delete all your zakat data including
                    entries, settings, and backups. This action cannot be
                    undone.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleClearData}
                    variant="destructive"
                    className="font-body"
                  >
                    Yes, Delete Everything
                  </Button>
                  <Button
                    onClick={() => setShowClearConfirm(false)}
                    variant="outline"
                    className="font-body bg-transparent"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
