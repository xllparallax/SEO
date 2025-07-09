import { useNavigate, useSearch } from "@tanstack/react-router";
import React, { useCallback, useEffect, useState } from "react";
import { Route } from "..";

const useDirectoryFiles = (directoryId: string) => {
  const navigate = useNavigate();
  const { search } = useSearch({
    from: "/_authenticated/seo/content/file-manager/files/$directoryId",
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

export default useDirectoryFiles;
