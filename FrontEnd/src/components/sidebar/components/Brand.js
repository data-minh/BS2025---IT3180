import React from "react";
import { Flex } from "@chakra-ui/react";
import BrandMark from "components/brand/BrandMark";
import { HSeparator } from "components/separator/Separator";

export function SidebarBrand() {
  return (
    <Flex align="stretch" direction="column">
      <BrandMark />
      <HSeparator mb="20px" />
    </Flex>
  );
}

export default SidebarBrand;
