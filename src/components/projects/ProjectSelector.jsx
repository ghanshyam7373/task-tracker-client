import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Button,
} from "@mui/material";
import { useEffect, useState } from "react";
import { getProjects } from "../../api/projectApi";
import AddIcon from "@mui/icons-material/Add";
import CreateProjectDialog from "./CreateProjectDialog";
import { useProject } from "../../context/ProjectContext";

export default function ProjectSelector() {
  const [projects, setProjects] = useState([]);
  const [open, setOpen] = useState(false);
  const { setProject } = useProject();

  const loadProjects = () => getProjects().then(setProjects);

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <Box>
      <CreateProjectDialog
        open={open}
        onCreated={loadProjects}
        onClose={() => setOpen(false)}
      />
      <Box
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
        mb={1}
      >
        <Typography variant="subtitle2" color="text.secondary">
          PROJECTS
        </Typography>
        <Button onClick={() => setOpen(true)}>
          <AddIcon />
        </Button>
      </Box>

      <List dense>
        {projects.map((p) => (
          <ListItemButton key={p.id} onClick={() => setProject(p)}>
            <ListItemText primary={p.name} />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ mt: 2 }} />
    </Box>
  );
}
