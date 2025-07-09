import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Route } from "..";

const useDirectoryManager = () => {
  const navigate = useNavigate();
  const { search } = useSearch({
    from: "/_authenticated/seo/content/file-manager/files/",
  });
  const [searchQuery, setSearchQuery] = useState<string>(search ?? "");

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;
      setSearchQuery(newValue);

      navigate({
        to: Route.fullPath,
        search: (prev) => ({
          ...prev,
          search: newValue || undefined,
        }),
        replace: true,
      });
    },
    [navigate]
  );

  useEffect(() => {
    setSearchQuery(search ?? "");
  }, [search]);

  return {
    searchQuery,
    handleSearchChange,
  };
};

export default useDirectoryManager;
