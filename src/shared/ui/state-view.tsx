import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

type StateViewProps = {
  state: "loading" | "empty" | "error";
  title: string;
  description?: string;
};

export function StateView({ state, title, description }: StateViewProps) {
  if (state === "loading") {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1, p: 3 }} role="status">
        <CircularProgress size={24} />
        <Typography>{title}</Typography>
      </Box>
    );
  }

  if (state === "error") {
    return (
      <Alert severity="error" aria-label={title}>
        {description ?? title}
      </Alert>
    );
  }

  return (
    <Box sx={{ p: 3, display: "flex", flexDirection: "column", alignItems: "center" }} role="status">
      <Typography variant="h6">{title}</Typography>
      {description ? <Typography color="text.secondary">{description}</Typography> : null}
    </Box>
  );
}
