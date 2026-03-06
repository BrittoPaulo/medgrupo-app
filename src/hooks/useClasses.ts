import { useEffect, useMemo } from "react";
import { useClassStore } from "../store/classStore";
import { useSearch } from "../context/SearchContext";
import { SchoolClass, SHIFT_LABELS } from "../types";

export function useClasses(schoolId: string) {
  const { classes, status, error, fetchClasses, addClass, editClass, removeClass, getClassById } =
    useClassStore();
  const { query } = useSearch();

  useEffect(() => {
    if (schoolId) {
      fetchClasses(schoolId);
    }
  }, [schoolId, fetchClasses]);

  const filtered = useMemo((): SchoolClass[] => {
    const schoolClasses = classes.filter((c) => c.schoolId === schoolId);
    if (!query.trim()) return schoolClasses;
    const lower = query.toLowerCase();
    return schoolClasses.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        SHIFT_LABELS[c.shift].toLowerCase().includes(lower) ||
        String(c.year).includes(lower),
    );
  }, [classes, query, schoolId]);

  const isLoading = status === "loading";
  const hasError = status === "error";

  return {
    classes: filtered,
    allClasses: classes,
    isLoading,
    hasError,
    error,
    fetchClasses,
    addClass,
    editClass,
    removeClass,
    getClassById,
  };
}
