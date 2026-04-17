import { Box, Flex, Text } from "@chakra-ui/react";
import BrandMark from "components/brand/BrandMark";

export default function AuthPanel({
  eyebrow,
  title,
  description,
  children,
  aside,
}) {
  return (
    <Flex minH="100vh" direction={{ base: "column", lg: "row" }}>
      <Flex flex="1" px={{ base: "6", lg: "16" }} py={{ base: "10", lg: "14" }} align="center">
        <Box w="100%" maxW="460px">
          <BrandMark />
          <Text
            mt="10"
            textTransform="uppercase"
            letterSpacing="0.18em"
            fontSize="xs"
            color="brand.600"
          >
            {eyebrow}
          </Text>
          <Text
            mt="4"
            fontFamily="'Fraunces', serif"
            fontSize={{ base: "4xl", md: "5xl" }}
            fontWeight="700"
            color="warmNeutral.900"
          >
            {title}
          </Text>
          <Text mt="4" color="warmNeutral.600">
            {description}
          </Text>
          <Box mt="10">{children}</Box>
        </Box>
      </Flex>
      <Flex
        flex="1"
        px={{ base: "6", lg: "12" }}
        py={{ base: "0", lg: "12" }}
        display={{ base: "none", lg: "flex" }}
      >
        {aside}
      </Flex>
    </Flex>
  );
}
