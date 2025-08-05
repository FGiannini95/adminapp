import { Header } from "../../components/Header";
import { Box } from "@mui/material";
import { mockDataContacts } from "../../data/mockData";
import { DataGrid } from "@mui/x-data-grid";

export const Contacts = () => {
  // Define the structure of the the table at each columns
  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    { field: "registrarId", headerName: " Registrar ID" },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "age",
      headerName: "Age",
      type: "number",
      headerAlign: "left",
      align: "left",
    },
    {
      field: "phone",
      headerName: "Phone Number",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
    },
    {
      field: "address",
      headerName: "Address",
      flex: 1,
    },
    {
      field: "city",
      headerName: "City",
      flex: 1,
    },
    {
      field: "zipCode",
      headerName: "ZipoCode",
      flex: 1,
    },
  ];

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="CONTACTS"
          subtitle="List of Contact fo Future Reference"
        />
      </Box>
      <Box>
        <DataGrid rows={mockDataContacts} columns={columns} />
        {/* Should add GridToolbar but it is deprecated */}
      </Box>
    </Box>
  );
};
