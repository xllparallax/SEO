import { enqueueSnackbar } from "notistack";

export const SuccessNotification = ({ message }: { message: string }) => {
  enqueueSnackbar(message, {
    variant: "success",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right",
    },
  });
};

export const AlertNotification = ({ message }: { message: string }) => {
  enqueueSnackbar(message, {
    variant: "info",
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right",
    },
  });
};
