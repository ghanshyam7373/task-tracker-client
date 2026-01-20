import { Grid, Paper, Typography } from "@mui/material";

export default function DashboardStats({ stats }) {
  return (
    <Grid container spacing={2}>
      {stats.map((s) => (
        <Grid item xs={3} key={s.label}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">{s.value}</Typography>
            <Typography color="text.secondary">{s.label}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
