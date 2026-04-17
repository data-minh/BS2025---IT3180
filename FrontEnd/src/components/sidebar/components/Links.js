/* eslint-disable */
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Box, Flex, HStack, Text, useColorModeValue } from "@chakra-ui/react";

export function SidebarLinks(props) {
  const location = useLocation();
  const activeColor = useColorModeValue("warmNeutral.900", "white");
  const inactiveColor = useColorModeValue("warmNeutral.500", "secondaryGray.600");
  const activeIcon = useColorModeValue("brand.600", "white");
  const textColor = useColorModeValue("warmNeutral.600", "white");

  const { routes } = props;

  const activeRoute = (routeName, layout) => {
    const fullRoute = `${layout}${routeName}`.toLowerCase();
    const currentPath = location.pathname.toLowerCase();
    return currentPath === fullRoute || currentPath.startsWith(`${fullRoute}/`);
  };

  const createLinks = (routes) =>
    routes.map((route, index) => {
      if (route.category) {
        return (
          <React.Fragment key={index}>
            <Text
              fontSize="md"
              color={activeColor}
              fontWeight="bold"
              mx="auto"
              ps={{ sm: "10px", xl: "16px" }}
              pt="18px"
              pb="12px"
            >
              {route.name}
            </Text>
            {createLinks(route.items)}
          </React.Fragment>
        );
      }

      if (
        (route.layout === "/admin" ||
          route.layout === "/auth" ||
          route.layout === "/user" ||
          route.layout === "/rtl") &&
        route.icon
      ) {
        const isActive = activeRoute(route.path.toLowerCase(), route.layout.toLowerCase());

        return (
          <NavLink key={index} to={route.layout + route.path}>
            <Box mb="2">
              <HStack
                spacing="18px"
                px="16px"
                py="14px"
                borderRadius="20px"
                bg={isActive ? "rgba(184,137,30,0.10)" : "transparent"}
                border="1px solid"
                borderColor={isActive ? "rgba(184,137,30,0.18)" : "transparent"}
              >
                <Flex w="100%" alignItems="center" justifyContent="center">
                  <Box color={isActive ? activeIcon : textColor} me="18px">
                    {route.icon}
                  </Box>
                  <Text
                    me="auto"
                    color={isActive ? activeColor : inactiveColor}
                    fontWeight={isActive ? "700" : "500"}
                  >
                    {route.name}
                  </Text>
                </Flex>
              </HStack>
            </Box>
          </NavLink>
        );
      }

      return null;
    });

  return createLinks(routes);
}

export default SidebarLinks;
