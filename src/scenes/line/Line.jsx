import { Box } from "@mui/material";
import { Header } from "../../components/Header";

export const Line = () => {
  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Line Chart" subtitle="A very good line" />
      </Box>
      <Box height="15vh">
        {/* Here shoud be the <LineChart/> but if I use it the app crashes */}
      </Box>
    </Box>
  );
};
