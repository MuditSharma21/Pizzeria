export type AlertProps = {
  message: string;
  type: "success" | "info" | "warning" | "danger";
  offset?: number;
};
