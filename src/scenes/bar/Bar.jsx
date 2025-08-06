import { Box } from "@mui/material";
import { Header } from "../../components/Header";

export const Bar = () => {
  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Bar Chart"
          subtitle="All data explained in a proper way"
        />
      </Box>
      <Box height="15vh">
        {/* Here shoud be the <BarChart/> but if I use it the app crashes */}
      </Box>
    </Box>
  );
};
