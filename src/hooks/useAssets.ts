import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AssetService } from "../services/assetService";

export function useFolders() {
  return useQuery({
    queryKey: ["folders"],
    queryFn: () => AssetService.getFolders(),
  });
}

export function useAssets(page = 1, pageSize = 20, folderId?: string) {
  return useQuery({
    queryKey: ["assets", page, pageSize, folderId],
    queryFn: () => AssetService.getAssets(page, pageSize, folderId),
  });
}

export function useUploadAssets() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      files,
      folderId,
      metadata,
    }: {
      files: File[];
      folderId?: string;
      metadata?: any[];
    }) => AssetService.uploadAssets(files, folderId, metadata),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["assets"] });

      queryClient.invalidateQueries({ queryKey: ["folders"] });
    },
  });
}

export function useDeleteAsset() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assetId: string) => AssetService.deleteAsset(assetId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["assets"] });
      queryClient.invalidateQueries({ queryKey: ["folders"] });
    },
  });
}

export function useCreateFolder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ name, parentId }: { name: string; parentId?: string }) =>
      AssetService.createFolder(name, parentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
    },
  });
}

export function useDeleteFolder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (folderId: string) => AssetService.deleteFolder(folderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
      queryClient.invalidateQueries({ queryKey: ["assets"] });
    },
  });
}

export function useUpdateFolder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ folderId, name }: { folderId: string; name: string }) =>
      AssetService.updateFolder(folderId, name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] });
    },
  });
}
