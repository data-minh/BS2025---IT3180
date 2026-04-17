import { Box, Flex, Text } from "@chakra-ui/react";

export default function BrandMark({ compact = false }) {
  return (
    <Flex align="center" gap={compact ? "10px" : "14px"}>
      <Box
        bg="brand.500"
        color="white"
        borderRadius="18px"
        px={compact ? "10px" : "12px"}
        py={compact ? "8px" : "10px"}
        fontWeight="800"
        letterSpacing="0.08em"
      >
        MP
      </Box>
      <Flex direction="column" gap="0">
        <Text
          fontFamily="'Fraunces', serif"
          fontSize={compact ? "lg" : "xl"}
          fontWeight="700"
        >
          MP Group
        </Text>
        {!compact && (
          <Text
            fontSize="xs"
            textTransform="uppercase"
            letterSpacing="0.18em"
            color="warmNeutral.500"
          >
            Residence Portal
          </Text>
        )}
      </Flex>
    </Flex>
  );
}
