import { Box, Typography, Button } from "@mui/material";
import ProjectSelector from "../projects/ProjectSelector";

export default function Sidebar() {
  return (
    <Box width={260} bgcolor="#111827" color="white" p={2}>
      <Typography variant="h6" mb={2}>
        TaskTracker
      </Typography>
      <ProjectSelector />
      <Button fullWidth sx={{ mt: 2 }} variant="contained">
        + New Project
      </Button>
    </Box>
  );
}
