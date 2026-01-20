import { Box, Typography } from "@mui/material";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function WeeklyHeatmap() {
  return (
    <Box>
      <Typography variant="subtitle1" mb={1}>
        Weekly Activity
      </Typography>

      <Box display="flex" gap={1}>
        {days.map((d) => (
          <Box
            key={d}
            sx={{
              width: 40,
              height: 40,
              bgcolor: "primary.light",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 600,
            }}
          >
            {d[0]}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
