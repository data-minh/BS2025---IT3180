import {
  Box,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Flex,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import AdminNavbarLinks from "components/navbar/NavbarLinksAdmin";

export default function AdminNavbar(props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const changeNavbar = () => {
      setScrolled(window.scrollY > 1);
    };

    window.addEventListener("scroll", changeNavbar);
    return () => window.removeEventListener("scroll", changeNavbar);
  }, []);

  const { secondary, message, brandText } = props;

  const mainText = useColorModeValue("warmNeutral.900", "white");
  const secondaryText = useColorModeValue("warmNeutral.500", "whiteAlpha.700");
  const navbarBg = useColorModeValue(
    "rgba(255, 251, 245, 0.78)",
    "rgba(11,20,55,0.5)"
  );
  const navbarShadow = scrolled
    ? "0 12px 32px rgba(63, 48, 24, 0.10)"
    : "none";
  const navbarBorder = "rgba(184,137,30,0.12)";

  return (
    <Box
      position="fixed"
      boxShadow={navbarShadow}
      bg={navbarBg}
      borderColor={navbarBorder}
      backdropFilter="blur(20px)"
      borderRadius="24px"
      borderWidth="1px"
      borderStyle="solid"
      transition="box-shadow 0.25s linear, background-color 0.25s linear, border 0.25s linear"
      alignItems={{ xl: "center" }}
      display={secondary ? "block" : "flex"}
      minH="82px"
      justifyContent={{ xl: "center" }}
      lineHeight="25.6px"
      mx="auto"
      pb="10px"
      right={{ base: "12px", md: "30px", lg: "30px", xl: "30px" }}
      px={{ sm: "15px", md: "16px" }}
      ps={{ xl: "20px" }}
      pt="10px"
      top={{ base: "12px", md: "16px", lg: "20px", xl: "20px" }}
      w={{
        base: "calc(100vw - 6%)",
        md: "calc(100vw - 8%)",
        lg: "calc(100vw - 6%)",
        xl: "calc(100vw - 350px)",
        "2xl": "calc(100vw - 365px)",
      }}
    >
      <Flex
        w="100%"
        flexDirection={{ sm: "column", md: "row" }}
        alignItems={{ xl: "center" }}
      >
        <Box mb={{ sm: "8px", md: "0px" }}>
          <Breadcrumb spacing="10px">
            <BreadcrumbItem color={secondaryText} fontSize="sm" mb="5px">
              <BreadcrumbLink href="#" color={secondaryText}>
                MP Group
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem color={secondaryText} fontSize="sm" mb="5px">
              <BreadcrumbLink href="#" color={secondaryText}>
                {brandText}
              </BreadcrumbLink>
            </BreadcrumbItem>
          </Breadcrumb>
          <Text
            color={mainText}
            fontFamily="'Fraunces', serif"
            fontWeight="700"
            fontSize={{ base: "2xl", md: "34px" }}
          >
            {brandText}
          </Text>
        </Box>
        <Box ms="auto" w={{ sm: "100%", md: "unset" }}>
          <AdminNavbarLinks
            onOpen={props.onOpen}
            logoText={props.logoText}
            secondary={props.secondary}
            fixed={props.fixed}
            scrolled={scrolled}
          />
        </Box>
      </Flex>
      {secondary && message ? <Text color={secondaryText}>{message}</Text> : null}
    </Box>
  );
}

AdminNavbar.propTypes = {
  brandText: PropTypes.string,
  variant: PropTypes.string,
  secondary: PropTypes.bool,
  fixed: PropTypes.bool,
  onOpen: PropTypes.func,
};
