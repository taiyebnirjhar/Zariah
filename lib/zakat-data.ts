/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ZakatEntry {
  id: string;
  amount: number;
  date: string;
  description: string;
  recipient?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ZakatData {
  year: number;
  totalZakatAmount: number;
  setupDate: string;
  zakatEntries: ZakatEntry[];
  lastBackup?: string;
  version: string;
}

const STORAGE_KEY = "zakatData";
const BACKUP_KEY = "zakatDataBackup";
const CURRENT_VERSION = "1.0.0";

export class ZakatDataManager {
  static validateData(data: any): data is ZakatData {
    return (
      data &&
      typeof data.year === "number" &&
      typeof data.totalZakatAmount === "number" &&
      typeof data.setupDate === "string" &&
      Array.isArray(data.zakatEntries) &&
      data.zakatEntries.every(
        (entry: any) =>
          typeof entry.id === "string" &&
          typeof entry.amount === "number" &&
          typeof entry.date === "string" &&
          typeof entry.description === "string"
      )
    );
  }

  static getData(): ZakatData | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return null;

      const parsed = JSON.parse(data);
      if (!this.validateData(parsed)) {
        console.error("Invalid zakat data format");
        return null;
      }

      // Migrate old data if needed
      return this.migrateData(parsed);
    } catch (error) {
      console.error("Error loading zakat data:", error);
      return null;
    }
  }

  static saveData(data: ZakatData): boolean {
    try {
      // Add version and timestamps
      const dataToSave = {
        ...data,
        version: CURRENT_VERSION,
        lastBackup: new Date().toISOString(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));

      // Create automatic backup
      this.createBackup(dataToSave);
      return true;
    } catch (error) {
      console.error("Error saving zakat data:", error);
      return false;
    }
  }

  static addEntry(
    entry: Omit<ZakatEntry, "id" | "createdAt" | "updatedAt">
  ): boolean {
    const data = this.getData();
    if (!data) return false;

    const now = new Date().toISOString();
    const newEntry: ZakatEntry = {
      ...entry,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: now,
      updatedAt: now,
    };

    data.zakatEntries.push(newEntry);
    return this.saveData(data);
  }

  static updateEntry(id: string, updates: Partial<ZakatEntry>): boolean {
    const data = this.getData();
    if (!data) return false;

    const entryIndex = data.zakatEntries.findIndex((entry) => entry.id === id);
    if (entryIndex === -1) return false;

    data.zakatEntries[entryIndex] = {
      ...data.zakatEntries[entryIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return this.saveData(data);
  }

  static deleteEntry(id: string): boolean {
    const data = this.getData();
    if (!data) return false;

    data.zakatEntries = data.zakatEntries.filter((entry) => entry.id !== id);
    return this.saveData(data);
  }

  static exportData(): string {
    const data = this.getData();
    if (!data) throw new Error("No data to export");

    return JSON.stringify(data, null, 2);
  }

  static importData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (!this.validateData(data)) {
        throw new Error("Invalid data format");
      }

      return this.saveData(data);
    } catch (error) {
      console.error("Error importing data:", error);
      return false;
    }
  }

  static createBackup(data?: ZakatData): boolean {
    try {
      const dataToBackup = data || this.getData();
      if (!dataToBackup) return false;

      localStorage.setItem(BACKUP_KEY, JSON.stringify(dataToBackup));
      return true;
    } catch (error) {
      console.error("Error creating backup:", error);
      return false;
    }
  }

  static restoreBackup(): boolean {
    try {
      const backup = localStorage.getItem(BACKUP_KEY);
      if (!backup) return false;

      const data = JSON.parse(backup);
      if (!this.validateData(data)) return false;

      return this.saveData(data);
    } catch (error) {
      console.error("Error restoring backup:", error);
      return false;
    }
  }

  static clearAllData(): boolean {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(BACKUP_KEY);
      return true;
    } catch (error) {
      console.error("Error clearing data:", error);
      return false;
    }
  }

  private static migrateData(data: any): ZakatData {
    // Add version if missing
    if (!data.version) {
      data.version = CURRENT_VERSION;
    }

    // Add timestamps to entries if missing
    data.zakatEntries = data.zakatEntries.map((entry: any) => ({
      ...entry,
      createdAt: entry.createdAt || entry.date || new Date().toISOString(),
      updatedAt: entry.updatedAt || entry.date || new Date().toISOString(),
    }));

    return data;
  }

  static getStats() {
    const data = this.getData();
    if (!data) return null;

    const totalGiven = data.zakatEntries.reduce(
      (sum, entry) => sum + entry.amount,
      0
    );
    const remaining = Math.max(0, data.totalZakatAmount - totalGiven);
    const progressPercentage = Math.min(
      100,
      (totalGiven / data.totalZakatAmount) * 100
    );
    const isComplete = totalGiven >= data.totalZakatAmount;

    const entriesByMonth = data.zakatEntries.reduce(
      (acc, entry) => {
        const month = entry.date.substring(0, 7); // YYYY-MM
        acc[month] = (acc[month] || 0) + entry.amount;
        return acc;
      },
      {} as Record<string, number>
    );

    return {
      totalZakat: data.totalZakatAmount,
      totalGiven,
      remaining,
      progressPercentage,
      isComplete,
      entryCount: data.zakatEntries.length,
      entriesByMonth,
      averageContribution:
        data.zakatEntries.length > 0
          ? totalGiven / data.zakatEntries.length
          : 0,
    };
  }
}
