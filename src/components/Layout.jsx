import { Box } from "@mui/material";

import Header from "./Header";
import Sidebar from "./Sidebar";

const drawerWidth = 260;

function Layout({ children }) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
        }}
      >
        <Header />

        <Box
          sx={{
            p: 4,
          }}
        >
          {children}
        </Box>

      </Box>
    </Box>
  );
}

export default Layout;