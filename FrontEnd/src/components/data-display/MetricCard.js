import { Stat, StatHelpText, StatLabel, StatNumber } from "@chakra-ui/react";
import Card from "components/card/Card";

export default function MetricCard({ label, value, hint, ...rest }) {
  return (
    <Card {...rest}>
      <Stat>
        <StatLabel color="warmNeutral.600" fontSize="sm" fontWeight="600">
          {label}
        </StatLabel>
        <StatNumber
          mt="3"
          fontFamily="'Fraunces', serif"
          color="warmNeutral.900"
          fontSize={{ base: "3xl", md: "4xl" }}
        >
          {value}
        </StatNumber>
        {hint ? (
          <StatHelpText color="warmNeutral.500" mb="0">
            {hint}
          </StatHelpText>
        ) : null}
      </Stat>
    </Card>
  );
}
