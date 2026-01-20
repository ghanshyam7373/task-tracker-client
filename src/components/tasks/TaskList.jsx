import { Stack, Checkbox, Paper, Typography, Chip } from "@mui/material";

export default function TaskList({ tasks, onToggle, setIsChanged }) {
  return (
    <Stack spacing={1}>
      {tasks?.map((t) => (
        <Paper
          key={t.id}
          sx={{
            p: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Checkbox
            checked={t.completed}
            onChange={() => {
              setIsChanged((prev) => !prev);
              onToggle(t);
            }}
          />
          <Typography sx={{ flex: 1 }}>{t.name}</Typography>
          <Chip label={t.scheduledTime} size="small" />
        </Paper>
      ))}
    </Stack>
  );
}
