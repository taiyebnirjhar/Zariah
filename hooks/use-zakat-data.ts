"use client";

import {
  type ZakatData,
  type ZakatEntry,
  ZakatDataManager,
} from "@/lib/zakat-data";
import { useCallback, useEffect, useState } from "react";

export function useZakatData() {
  const [data, setData] = useState<ZakatData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(() => {
    try {
      setLoading(true);
      setError(null);
      const zakatData = ZakatDataManager.getData();
      setData(zakatData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveData = useCallback((newData: ZakatData) => {
    try {
      const success = ZakatDataManager.saveData(newData);
      if (success) {
        setData(newData);
        setError(null);
        return true;
      } else {
        setError("Failed to save data");
        return false;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save data");
      return false;
    }
  }, []);

  const addEntry = useCallback(
    (entry: Omit<ZakatEntry, "id" | "createdAt" | "updatedAt">) => {
      try {
        const success = ZakatDataManager.addEntry(entry);
        if (success) {
          loadData(); // Reload to get updated data
          return true;
        } else {
          setError("Failed to add entry");
          return false;
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to add entry");
        return false;
      }
    },
    [loadData]
  );

  const updateEntry = useCallback(
    (id: string, updates: Partial<ZakatEntry>) => {
      try {
        const success = ZakatDataManager.updateEntry(id, updates);
        if (success) {
          loadData(); // Reload to get updated data
          return true;
        } else {
          setError("Failed to update entry");
          return false;
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to update entry");
        return false;
      }
    },
    [loadData]
  );

  const deleteEntry = useCallback(
    (id: string) => {
      try {
        const success = ZakatDataManager.deleteEntry(id);
        if (success) {
          loadData(); // Reload to get updated data
          return true;
        } else {
          setError("Failed to delete entry");
          return false;
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to delete entry");
        return false;
      }
    },
    [loadData]
  );

  const exportData = useCallback(() => {
    try {
      return ZakatDataManager.exportData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to export data");
      return null;
    }
  }, []);

  const importData = useCallback(
    (jsonString: string) => {
      try {
        const success = ZakatDataManager.importData(jsonString);
        if (success) {
          loadData(); // Reload to get updated data
          return true;
        } else {
          setError("Failed to import data");
          return false;
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to import data");
        return false;
      }
    },
    [loadData]
  );

  const clearAllData = useCallback(() => {
    try {
      const success = ZakatDataManager.clearAllData();
      if (success) {
        setData(null);
        setError(null);
        return true;
      } else {
        setError("Failed to clear data");
        return false;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to clear data");
      return false;
    }
  }, []);

  const stats = data ? ZakatDataManager.getStats() : null;

  return {
    data,
    loading,
    error,
    stats,
    saveData,
    addEntry,
    updateEntry,
    deleteEntry,
    exportData,
    importData,
    clearAllData,
    reload: loadData,
  };
}
