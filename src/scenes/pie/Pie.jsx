import { Box } from "@mui/material";
import { Header } from "../../components/Header";

export const Pie = () => {
  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Pie Chart" subtitle="Just some pie and apple" />
      </Box>
      <Box height="15vh">
        {/* Here shoud be the <PieChart/> but if I use it the app crashes */}
      </Box>
    </Box>
  );
};
