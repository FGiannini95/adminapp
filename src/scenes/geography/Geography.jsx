import { Box } from "@mui/material";
import { Header } from "../../components/Header";

export const Geography = () => {
  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="Geography Chart" subtitle="Geographyis what it is" />
      </Box>
      <Box height="15vh">
        {/* Here shoud be the <GeographyeChart/> but if I use it the app crashes */}
      </Box>
    </Box>
  );
};
