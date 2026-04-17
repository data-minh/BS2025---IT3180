import { Box, Flex, Text } from "@chakra-ui/react";

export default function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}) {
  return (
    <Flex
      justify="space-between"
      align={{ base: "start", lg: "end" }}
      gap="6"
      direction={{ base: "column", lg: "row" }}
    >
      <Box>
        {eyebrow ? (
          <Text
            textTransform="uppercase"
            letterSpacing="0.18em"
            fontSize="xs"
            color="brand.600"
            mb="3"
          >
            {eyebrow}
          </Text>
        ) : null}
        <Text
          as="h1"
          fontFamily="'Fraunces', serif"
          fontSize={{ base: "3xl", md: "4xl" }}
          fontWeight="700"
          color="warmNeutral.900"
        >
          {title}
        </Text>
        {description ? (
          <Text mt="3" color="warmNeutral.600" maxW="3xl">
            {description}
          </Text>
        ) : null}
      </Box>
      {actions ? (
        <Flex gap="3" wrap="wrap">
          {actions}
        </Flex>
      ) : null}
    </Flex>
  );
}
