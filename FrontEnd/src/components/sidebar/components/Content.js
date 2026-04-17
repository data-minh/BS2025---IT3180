import { Box, Flex, Stack } from "@chakra-ui/react";
import Brand from "components/sidebar/components/Brand";
import Links from "components/sidebar/components/Links";
import React from "react";

function SidebarContent(props) {
  const { routes } = props;

  return (
    <Flex direction="column" height="100%" pt="28px" px="18px">
      <Brand />
      <Stack direction="column" mb="auto" mt="12px">
        <Box ps="8px" pe="8px">
          <Links routes={routes} />
        </Box>
      </Stack>
    </Flex>
  );
}

export default SidebarContent;
