import { Box, Grid } from "@chakra-ui/react";
import Banner from "views/admin/profile/components/Banner";
import General from "views/admin/profile/components/General";
import ApartmentList from "./components/ApartmentList";
import banner from "assets/img/auth/banner.png";
import avatar from "assets/img/avatars/avatarSimmmple.png";
import React from "react";
import PageHeader from "components/layout/PageHeader";

export default function Overview() {
  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <PageHeader
        eyebrow="Admin account"
        title="Profile & Residence Snapshot"
        description="Review your administrator profile, contact data, and managed apartments from one branded overview."
      />
      <Grid
        mt="6"
        templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
        templateRows={{ base: "repeat(3, auto)", lg: "auto auto" }}
        gap={{ base: "20px", xl: "20px" }}
      >
        <Banner
          gridArea="1 / 1 / 2 / 2"
          banner={banner}
          avatar={avatar}
          name="MP Group Residence Admin"
          job="Operations and community oversight"
        />
        <General
          gridArea={{ base: "2 / 1 / 3 / 2", lg: "1 / 2 / 2 / 3" }}
          minH="365px"
          pe="20px"
        />
        <ApartmentList 
  gridArea={{ base: "3 / 1 / 4 / 2", lg: "2 / 1 / 3 / 3" }} 
  maxW="unset"
/>

      </Grid>
    </Box>
  );
}
