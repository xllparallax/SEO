import { enqueueSnackbar } from "notistack";

export const SuccessNotification = ({ message }: { message: string }) => {
  enqueueSnackbar(<span className="text-xs">{message}</span>, {
    variant: "success",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right",
    },
  });
};

export const AlertNotification = ({ message }: { message: string }) => {
  enqueueSnackbar(<span className="text-xs">{message}</span>, {
    variant: "info",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right",
    },
  });
};
