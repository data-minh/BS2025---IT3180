import { Box, Flex, Text } from "@chakra-ui/react";
import Card from "components/card/Card";

export default function SectionCard({
  title,
  description,
  actions,
  children,
  ...rest
}) {
  return (
    <Card {...rest}>
      {(title || description || actions) && (
        <Flex
          align={{ base: "start", md: "center" }}
          justify="space-between"
          gap="4"
          direction={{ base: "column", md: "row" }}
          mb="5"
        >
          <Box>
            {title ? (
              <Text
                fontFamily="'Fraunces', serif"
                fontSize="2xl"
                fontWeight="700"
                color="warmNeutral.900"
              >
                {title}
              </Text>
            ) : null}
            {description ? (
              <Text mt="2" color="warmNeutral.600">
                {description}
              </Text>
            ) : null}
          </Box>
          {actions ? <Flex gap="3">{actions}</Flex> : null}
        </Flex>
      )}
      {children}
    </Card>
  );
}
