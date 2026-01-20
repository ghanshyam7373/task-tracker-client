import { Box, Grid, Paper, Typography } from "@mui/material";
import WeeklyHeatmap from "../components/dashboard/WeeklyHeatmap";
import TaskCharts from "../components/dashboard/TaskCharts";
import { useProject } from "../context/ProjectContext";

export default function DashboardPage() {
  const { totalTasks, completedTasks, completion } = useProject();

  return (
    <>
      <Box>
        <Typography variant="h5" mb={2}>
          Dashboard
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2">Total Tasks</Typography>
              <Typography variant="h4">{totalTasks}</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2">Completed</Typography>
              <Typography variant="h4" color="success.main">
                {completedTasks}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle2">Completion Rate</Typography>
              <Typography variant="h4">{completion}</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <WeeklyHeatmap />
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <TaskCharts />
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
