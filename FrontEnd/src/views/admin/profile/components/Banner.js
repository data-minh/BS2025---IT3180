// Chakra imports
import { Avatar, Box, Text, useColorModeValue } from "@chakra-ui/react";
import Card from "components/card/Card.js";
import React from "react";

export default function Banner(props) {
  const { banner, avatar, name, job } = props;
  // Chakra Color Mode
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "gray.400";
  const borderColor = useColorModeValue(
    "white !important",
    "#111C44 !important"
  );
  return (
    <Card mb={{ base: "0px", lg: "20px" }} align='center' w="100%" minH="320px">
      <Box
        bg={`url(${banner})`}
        bgSize='cover'
        bgPosition='center'
        borderRadius='24px'
        h='160px'
        w='100%'
      />
      <Avatar
        mx='auto'
        src={avatar}
        h='110px'
        w='110px'
        mt='-56px'
        border='4px solid'
        borderColor={borderColor}
      />
      <Text color={textColorPrimary} fontWeight='bold' fontSize='2xl' mt='10px' fontFamily="'Fraunces', serif">
        {name}
      </Text>
      <Text color={textColorSecondary} fontSize='sm'>
        {job}
      </Text>
      <Text mt="4" color="warmNeutral.600" fontSize="sm" textAlign="center" maxW="md">
        Premium residence operations with a warm, light-first interface aligned to the MP Group brand system.
      </Text>
    </Card>
  );
}
