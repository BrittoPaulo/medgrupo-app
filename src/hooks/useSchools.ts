import { useEffect, useMemo } from "react";
import { useSchoolStore } from "../store/schoolStore";
import { useSearch } from "../context/SearchContext";
import { School } from "../types";

export function useSchools() {
  const {
    schools,
    status,
    error,
    fetchSchools,
    addSchool,
    editSchool,
    removeSchool,
    getSchoolById,
  } = useSchoolStore();
  const { query } = useSearch();

  useEffect(() => {
    if (status === "idle") {
      fetchSchools();
    }
  }, [status, fetchSchools]);

  const filtered = useMemo((): School[] => {
    if (!query.trim()) return schools;
    const lower = query.toLowerCase();
    return schools.filter(
      (s) => s.name.toLowerCase().includes(lower) || s.address.toLowerCase().includes(lower),
    );
  }, [schools, query]);

  const isLoading = status === "loading";
  const hasError = status === "error";

  return {
    schools: filtered,
    allSchools: schools,
    isLoading,
    hasError,
    error,
    fetchSchools,
    addSchool,
    editSchool,
    removeSchool,
    getSchoolById,
  };
}
