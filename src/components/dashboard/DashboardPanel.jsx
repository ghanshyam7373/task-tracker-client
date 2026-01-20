import { Paper, Typography, Stack } from "@mui/material";
import { useProject } from "../../context/ProjectContext";

export default function DashboardPanel() {
  const { totalTasks, completedTasks, completion } = useProject();

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="subtitle1" mb={1}>
        Project Analytics
      </Typography>

      <Stack spacing={1}>
        <Typography>Total Tasks: {totalTasks}</Typography>
        <Typography color="success.main">
          Completed: {completedTasks}
        </Typography>
        <Typography>Completion: {completion}%</Typography>
      </Stack>
    </Paper>
  );
}
