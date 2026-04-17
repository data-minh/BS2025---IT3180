import { Box, SimpleGrid, Button, useDisclosure } from "@chakra-ui/react";
import UserTable from "./UserTable";
import UserFilterModal from "./FilterModal"; // Import modal filter
import { useEffect, useState, useCallback, useRef } from "react";
import axios from "axios";
import { columnsDataColumns } from "./ColumnsData";
import PageHeader from "components/layout/PageHeader";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export default function Settings() {
  const [tableComplaintData, setTableComplaintData] = useState([]);
  const pollingIntervalRef = useRef(null);
  const { isOpen: isFilterOpen, onOpen: onFilterOpen, onClose: onFilterClose } = useDisclosure();

  const fetchComplaintData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("Token not found");
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/api/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("response = ", response)

      setTableComplaintData(response.data.data || response.data);
    } catch (error) {
      console.error("Error fetching apartments:", error);
    }
  }, []);

  const handleFilterSuccess = (newData) => {
    setTableComplaintData(newData);
  };

  useEffect(() => {
    fetchComplaintData();

    pollingIntervalRef.current = setInterval(() => {
      fetchComplaintData();
    }, 1000000);

    return () => {
      clearInterval(pollingIntervalRef.current);
    };
  }, [fetchComplaintData]);

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <PageHeader
        eyebrow="Resident management"
        title="Resident Directory"
        description="Manage resident accounts, activation status, apartment links, and outreach actions."
      />
      <SimpleGrid
        mt="6"
        mb="20px"
        columns={{ sm: 1, md: 1 }}
        spacing={{ base: "20px", xl: "20px" }}
      >
        <UserTable
          columnsConfig={columnsDataColumns}
          tableData={tableComplaintData}
          refreshData={fetchComplaintData}
        />
      </SimpleGrid>
      <UserFilterModal
        isOpen={isFilterOpen}
        onClose={onFilterClose}
        onFilterSuccess={handleFilterSuccess}
      />
    </Box>
  );
}
