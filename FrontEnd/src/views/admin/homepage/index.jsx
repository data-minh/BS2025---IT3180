import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Flex,
  List,
  ListItem,
  SimpleGrid,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { MdArrowOutward, MdOutlineApartment, MdPeople, MdReceiptLong } from "react-icons/md";
import axios from "axios";
import MetricCard from "components/data-display/MetricCard";
import PageHeader from "components/layout/PageHeader";
import SectionCard from "components/layout/SectionCard";
import StatusBadge from "components/data-display/StatusBadge";
import { formatShortDate, formatVnd } from "utils/formatters";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

function AdminHomePage() {
  const [summary, setSummary] = useState({
    bills: [],
    apartments: [],
    residents: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    Promise.all([
      axios.get(`${API_BASE_URL}/api/admin/bills`, { headers }).catch(() => ({ data: [] })),
      axios
        .get(`${API_BASE_URL}/api/apartments/list`, { headers })
        .catch(() => ({ data: [] })),
      axios.get(`${API_BASE_URL}/api/admin/users`, { headers }).catch(() => ({ data: [] })),
    ])
      .then(([bills, apartments, residents]) => {
        setSummary({
          bills: Array.isArray(bills.data) ? bills.data : bills.data?.data || [],
          apartments: Array.isArray(apartments.data)
            ? apartments.data
            : apartments.data?.data || [],
          residents: Array.isArray(residents.data)
            ? residents.data
            : residents.data?.data || [],
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const metrics = useMemo(() => {
    const bills = summary.bills || [];
    const apartments = summary.apartments || [];
    const residents = summary.residents || [];
    return {
      totalBills: bills.length,
      unpaidBills: bills.filter((bill) => bill.status === "UNPAID").length,
      overdueBills: bills.filter((bill) => bill.status === "OVERDUE").length,
      apartments: apartments.length,
      residents: residents.length,
      occupiedApartments: apartments.filter((apartment) =>
        String(apartment.status || "").toUpperCase().includes("OCC")
      ).length,
      unpaidAmount: bills
        .filter((bill) => bill.status !== "PAID")
        .reduce((total, bill) => total + Number(bill.amount || 0), 0),
    };
  }, [summary]);

  const recentBills = (summary.bills || []).slice(0, 5);

  return (
    <Box pt={{ base: "120px", md: "88px", xl: "88px" }}>
      <PageHeader
        eyebrow="Administrator workspace"
        title="Residence Overview"
        description="Track billing pressure, occupancy activity, and resident operations from one command surface."
        actions={
          <>
            <Button variant="lightBrand" leftIcon={<MdOutlineApartment />}>
              Apartment inventory
            </Button>
            <Button variant="brand" leftIcon={<MdArrowOutward />}>
              Review billing
            </Button>
          </>
        }
      />

      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap="5" mt="8">
        <MetricCard label="Total bills" value={metrics.totalBills} hint="All billing records" />
        <MetricCard label="Unpaid bills" value={metrics.unpaidBills} hint="Need follow-up" />
        <MetricCard label="Apartments" value={metrics.apartments} hint="Managed inventory" />
        <MetricCard label="Residents" value={metrics.residents} hint="Active resident records" />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, xl: 3 }} gap="5" mt="6">
        <SectionCard
          title="Operational pressure"
          description="Monitor unpaid value, overdue counts, and occupancy in one place."
          gridColumn={{ base: "auto", xl: "span 2" }}
        >
          {loading ? (
            <Flex py="10" justify="center">
              <Spinner color="brand.500" />
            </Flex>
          ) : (
            <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
              <MetricCard label="Outstanding amount" value={formatVnd(metrics.unpaidAmount)} />
              <MetricCard label="Overdue bills" value={metrics.overdueBills} />
              <MetricCard label="Occupied apartments" value={metrics.occupiedApartments} />
            </SimpleGrid>
          )}
        </SectionCard>

        <SectionCard title="Management focus" description="Areas requiring attention today.">
          <List spacing="4">
            <ListItem>
              <Flex align="center" justify="space-between">
                <Box>
                  <Text fontWeight="600">Billing follow-up</Text>
                  <Text color="warmNeutral.600" fontSize="sm">
                    {metrics.unpaidBills} open bill items need review.
                  </Text>
                </Box>
                <MdReceiptLong />
              </Flex>
            </ListItem>
            <ListItem>
              <Flex align="center" justify="space-between">
                <Box>
                  <Text fontWeight="600">Resident coordination</Text>
                  <Text color="warmNeutral.600" fontSize="sm">
                    {metrics.residents} resident records are currently linked.
                  </Text>
                </Box>
                <MdPeople />
              </Flex>
            </ListItem>
            <ListItem>
              <Flex align="center" justify="space-between">
                <Box>
                  <Text fontWeight="600">Apartment inventory</Text>
                  <Text color="warmNeutral.600" fontSize="sm">
                    {metrics.apartments} apartments tracked in the system.
                  </Text>
                </Box>
                <MdOutlineApartment />
              </Flex>
            </ListItem>
          </List>
        </SectionCard>
      </SimpleGrid>

      <SectionCard
        mt="6"
        title="Recent billing activity"
        description="Latest bill records currently visible to the admin console."
      >
        {recentBills.length === 0 ? (
          <Text color="warmNeutral.600">
            No billing records are available yet. This space will update automatically
            when the backend returns bill data.
          </Text>
        ) : (
          <List spacing="4">
            {recentBills.map((bill) => (
              <ListItem key={bill.id || `${bill.apartmentNumber}-${bill.dueDate}`}>
                <Flex
                  align={{ base: "start", md: "center" }}
                  justify="space-between"
                  direction={{ base: "column", md: "row" }}
                  gap="3"
                >
                  <Box>
                    <Text fontWeight="700">
                      Apartment {bill.apartmentNumber || "--"}
                    </Text>
                    <Text color="warmNeutral.600" fontSize="sm">
                      Due {formatShortDate(bill.dueDate)} • {formatVnd(bill.amount)}
                    </Text>
                  </Box>
                  <StatusBadge value={bill.status} />
                </Flex>
              </ListItem>
            ))}
          </List>
        )}
      </SectionCard>
    </Box>
  );
}

export default AdminHomePage;
