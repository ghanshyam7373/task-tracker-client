import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Drawer,
} from "@mui/material";
import ProjectSelector from "../projects/ProjectSelector";

const drawerWidth = 260;

export default function AppLayout({ children }) {
  // const navigate = useNavigate();
  // const { setProject } = useProject();

  return (
    <Box sx={{ display: "flex" }}>
      {/* Topbar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1201,
          background: "background.paper",
          color: "text.primary",
        }}
        elevation={1}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Task Tracker
          </Typography>
          <Button
            style={{ color: "black" }}
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar />
        <Box p={2}>
          <ProjectSelector />
        </Box>
      </Drawer>

      {/* Main */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
