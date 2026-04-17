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
import { MdNotifications, MdOutlineApartment, MdPayments } from "react-icons/md";
import axios from "axios";
import MetricCard from "components/data-display/MetricCard";
import PageHeader from "components/layout/PageHeader";
import SectionCard from "components/layout/SectionCard";
import StatusBadge from "components/data-display/StatusBadge";
import { formatShortDate, formatVnd } from "utils/formatters";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

function UserHomePage() {
  const [homeData, setHomeData] = useState({
    resident: null,
    unreadCount: 0,
    bills: [],
    notifications: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    Promise.all([
      axios.get(`${API_BASE_URL}/api/user/home`, { headers }).catch(() => ({ data: {} })),
      axios
        .get(`${API_BASE_URL}/api/notifications/check`, { headers })
        .catch(() => ({ data: { unreadCount: 0, unreadNotifications: [], readNotifications: [] } })),
      axios.get(`${API_BASE_URL}/api/user/bills`, { headers }).catch(() => ({ data: [] })),
    ])
      .then(([home, notifications, bills]) => {
        setHomeData({
          resident: home.data?.resident || home.data || null,
          unreadCount: notifications.data?.unreadCount || 0,
          notifications: notifications.data?.unreadNotifications || [],
          bills: Array.isArray(bills.data) ? bills.data : bills.data?.data || [],
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const outstandingBills = useMemo(
    () => (homeData.bills || []).filter((bill) => bill.status !== "PAID"),
    [homeData.bills]
  );

  return (
    <Box pt={{ base: "120px", md: "88px", xl: "88px" }}>
      <PageHeader
        eyebrow="Resident portal"
        title="Welcome back"
        description="Review your apartments, billing status, and latest residence notifications."
        actions={
          <>
            <Button variant="lightBrand" leftIcon={<MdOutlineApartment />}>
              Apartments
            </Button>
            <Button variant="brand" leftIcon={<MdPayments />}>
              Open billing
            </Button>
          </>
        }
      />

      <SimpleGrid columns={{ base: 1, md: 3 }} gap="5" mt="8">
        <MetricCard
          label="Linked apartments"
          value={homeData.resident?.apartmentNumbers?.length || 0}
          hint="Connected to your profile"
        />
        <MetricCard label="Unread notifications" value={homeData.unreadCount} hint="Residence updates" />
        <MetricCard label="Portal role" value="Resident" hint="Resident access workspace" />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, xl: 3 }} gap="5" mt="6">
        <SectionCard
          title="Outstanding bills"
          description="Track unpaid items and due dates across your linked apartments."
          gridColumn={{ base: "auto", xl: "span 2" }}
        >
          {loading ? (
            <Flex py="10" justify="center">
              <Spinner color="brand.500" />
            </Flex>
          ) : outstandingBills.length === 0 ? (
            <Text color="warmNeutral.600">
              No unpaid bills are currently visible. Your billing summary will appear
              here when the backend returns payment data.
            </Text>
          ) : (
            <List spacing="4">
              {outstandingBills.slice(0, 5).map((bill) => (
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

        <SectionCard title="Resident context" description="Your current portal snapshot.">
          <List spacing="4">
            <ListItem>
              <Text fontWeight="700">Resident name</Text>
              <Text color="warmNeutral.600">
                {homeData.resident?.fullName || homeData.resident?.name || "--"}
              </Text>
            </ListItem>
            <ListItem>
              <Text fontWeight="700">Email</Text>
              <Text color="warmNeutral.600">{homeData.resident?.email || "--"}</Text>
            </ListItem>
            <ListItem>
              <Text fontWeight="700">Notifications</Text>
              <Text color="warmNeutral.600">
                {homeData.unreadCount} unread message(s)
              </Text>
            </ListItem>
          </List>
        </SectionCard>
      </SimpleGrid>

      <SectionCard
        mt="6"
        title="Latest notifications"
        description="The newest unread residence notifications linked to your account."
      >
        {homeData.notifications.length === 0 ? (
          <Text color="warmNeutral.600">
            No unread notifications at the moment.
          </Text>
        ) : (
          <List spacing="4">
            {homeData.notifications.slice(0, 5).map((notification) => (
              <ListItem key={notification.id || notification.createdAt}>
                <Flex align="center" justify="space-between" gap="4">
                  <Box>
                    <Text fontWeight="700">{notification.message}</Text>
                    <Text color="warmNeutral.600" fontSize="sm">
                      {formatShortDate(notification.createdAt)}
                    </Text>
                  </Box>
                  <MdNotifications />
                </Flex>
              </ListItem>
            ))}
          </List>
        )}
      </SectionCard>
    </Box>
  );
}

export default UserHomePage;
