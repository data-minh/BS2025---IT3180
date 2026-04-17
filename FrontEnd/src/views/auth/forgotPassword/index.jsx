import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import AuthPanel from "components/auth/AuthPanel";
import DefaultAuth from "layouts/auth/Default";
import { NavLink, useNavigate } from "react-router-dom";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

function ForgotPassword() {
  const navigate = useNavigate();
  const toast = useToast();
  const textColor = useColorModeValue("warmNeutral.900", "white");
  const textColorSecondary = useColorModeValue("warmNeutral.600", "secondaryGray.600");
  const textColorBrand = useColorModeValue("brand.600", "white");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const [username, setUsername] = useState("");

  const handleSend = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username }),
      });

      const data = await response.json();
      if (data.message === "OTP sent successfully") {
        toast({
          title: "Username confirmed",
          description: "OTP code sent to your email.",
          status: "success",
          duration: 1500,
          isClosable: true,
        });
        localStorage.setItem("username", username);
        setTimeout(() => navigate("/auth/verify-forgot-password"), 1000);
        return;
      }

      toast({
        title: "Request failed",
        description: "Please review your username and try again.",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast({
        title: "Connection error",
        description: "Please try again later.",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  return (
    <DefaultAuth>
      <AuthPanel
        eyebrow="Recovery access"
        title="Reset your account access"
        description="Provide your portal username and we will send a verification code to continue the password reset flow."
        aside={
          <Box borderRadius="32px" bg="rgba(255,255,255,0.68)" border="1px solid rgba(184,137,30,0.14)" p="10" w="100%">
            <Text fontFamily="'Fraunces', serif" fontSize="4xl" fontWeight="700">
              Secure account recovery for residents
            </Text>
            <Text mt="4" color="warmNeutral.600">
              Recovery stays linked to the verified account email already associated
              with your portal identity.
            </Text>
          </Box>
        }
      >
        <FormControl>
          <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor}>
            Username<Text color={brandStars}>*</Text>
          </FormLabel>
          <InputGroup size="md">
            <Input
              isRequired
              type="text"
              fontSize="sm"
              placeholder="Enter your username"
              mb="24px"
              size="lg"
              variant="auth"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </InputGroup>

          <Button variant="brand" fontWeight="600" w="100%" h="52px" mb="24px" onClick={handleSend}>
            Send recovery code
          </Button>

          <Text color={textColorSecondary} fontWeight="400" fontSize="14px">
            Need a new account?
            <NavLink to="/auth/sign-up">
              <Text color={textColorBrand} as="span" ms="5px" fontWeight="600">
                Create one now
              </Text>
            </NavLink>
          </Text>
        </FormControl>
      </AuthPanel>
    </DefaultAuth>
  );
}

export default ForgotPassword;
