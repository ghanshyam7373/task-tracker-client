import { Box, Button, Stack, Tab, Tabs, Typography } from "@mui/material";
import AppLayout from "../components/layout/AppLayout";
import { useState } from "react";
import CalendarPage from "./CalendarPage";
import DashboardPage from "./DashboardPage";
import { useProject } from "../context/ProjectContext";
import CreateTaskDialog from "../components/tasks/CreateTaskDialog";

function CustomTabPanel(props) {
  const { children, value, id } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== id}
      id={id}
      aria-labelledby={id}
      style={{ width: "100%", height: "100%" }}
    >
      {value === id && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function MainPage() {
  const [value, setValue] = useState(0);
  const { project } = useProject();
  const [open, setOpen] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <AppLayout>
      {!project ? (
        <Typography>Select a project</Typography>
      ) : (
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <Typography variant="h6">{project.name}</Typography>

          <Button variant="contained" onClick={() => setOpen(true)}>
            Add Task
          </Button>
        </Stack>
      )}
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab id="calender" label="Calender" value="calender" />
          <Tab id="dashboard" label="Dashboard" value="dashboard" />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} id="calender">
        <CalendarPage />
      </CustomTabPanel>
      <CustomTabPanel value={value} id="dashboard">
        <DashboardPage />
      </CustomTabPanel>
      <CreateTaskDialog open={open} onClose={() => setOpen(false)} />
    </AppLayout>
  );
}
