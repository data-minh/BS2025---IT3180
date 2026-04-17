import { Flex, Input } from "@chakra-ui/react";
import Card from "components/card/Card";

export default function DataTableShell({
  header,
  toolbar,
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Search",
  children,
}) {
  const showSearch = typeof onSearchChange === "function";

  return (
    <Card flexDirection="column" w="100%" px="0" overflow="hidden">
      <Flex
        px="28px"
        py="24px"
        justify="space-between"
        align={{ base: "start", lg: "center" }}
        direction={{ base: "column", lg: "row" }}
        gap="4"
      >
        {header}
        <Flex gap="3" wrap="wrap" align="center" w={{ base: "100%", lg: "auto" }}>
          {toolbar}
          {showSearch ? (
            <Input
              value={searchValue}
              onChange={onSearchChange}
              placeholder={searchPlaceholder}
              w={{ base: "100%", lg: "300px" }}
              bg="white"
              variant="main"
            />
          ) : null}
        </Flex>
      </Flex>
      {children}
    </Card>
  );
}
