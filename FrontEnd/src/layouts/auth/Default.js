import { Box, Flex } from "@chakra-ui/react";
import PropTypes from "prop-types";
import React from "react";
import Footer from "components/footer/FooterAuth";

function AuthIllustration(props) {
  const { children } = props;

  return (
    <Flex
      bg="linear-gradient(135deg, rgba(247,241,231,1) 0%, rgba(255,252,246,1) 45%, rgba(242,228,194,0.55) 100%)"
      justify="center"
      align="stretch"
      minH="100vh"
      position="relative"
    >
      <Flex
        w="100%"
        maxW="1440px"
        mx="auto"
        px={{ base: "20px", md: "30px", xl: "48px" }}
        py={{ base: "24px", md: "30px" }}
        direction="column"
      >
        <Box flex="1">{children}</Box>
        <Footer />
      </Flex>
    </Flex>
  );
}

AuthIllustration.propTypes = {
  illustrationBackground: PropTypes.string,
  image: PropTypes.any,
};

export default AuthIllustration;
