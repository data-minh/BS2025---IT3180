import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Icon,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import AuthPanel from "components/auth/AuthPanel";
import DefaultAuth from "layouts/auth/Default";
import { useNavigate } from "react-router-dom";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { RiEyeCloseLine } from "react-icons/ri";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

function VerifyForgot() {
  const navigate = useNavigate();
  const toast = useToast();
  const textColor = useColorModeValue("warmNeutral.900", "white");
  const textColorSecondary = useColorModeValue("warmNeutral.600", "secondaryGray.600");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const [show, setShow] = useState(false);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otpTimer, setOtpTimer] = useState(240);

  useEffect(() => {
    if (otpTimer <= 0) return undefined;
    const interval = setInterval(() => {
      setOtpTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [otpTimer]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleSend = async () => {
    const username = localStorage.getItem("username");
    if (!username) {
      navigate("/auth/forgot-password");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          username,
          email,
          newPassword,
          otp,
        }),
      });

      const data = await response.json();
      if (data.message === "Password changed successfully") {
        toast({
          title: "Password updated",
          status: "success",
          duration: 1500,
          isClosable: true,
        });
        localStorage.clear();
        setTimeout(() => navigate("/auth/sign-in"), 1000);
        return;
      }

      toast({
        title: "Reset failed",
        description: "Please review the email, password, and OTP code.",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error resetting password:", error);
      toast({
        title: "Connection error",
        description: "Please try again.",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
      localStorage.clear();
      setTimeout(() => navigate("/auth/sign-up"), 1000);
    }
  };

  return (
    <DefaultAuth>
      <AuthPanel
        eyebrow="Password recovery"
        title="Choose a new password"
        description="Confirm your email, enter the verification code, and set a new secure password for the residence portal."
        aside={
          <Box borderRadius="32px" bg="rgba(255,255,255,0.68)" border="1px solid rgba(184,137,30,0.14)" p="10" w="100%">
            <Text fontFamily="'Fraunces', serif" fontSize="4xl" fontWeight="700">
              One final verification step
            </Text>
            <Text mt="4" color="warmNeutral.600">
              Your reset code remains time-limited so account recovery stays private
              and auditable.
            </Text>
          </Box>
        }
      >
        <FormControl>
          <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor}>
            Email<Text color={brandStars}>*</Text>
          </FormLabel>
          <Input
            isRequired
            variant="auth"
            type="email"
            placeholder="Enter your email"
            mb="24px"
            size="lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor}>
            New Password<Text color={brandStars}>*</Text>
          </FormLabel>
          <InputGroup size="md">
            <Input
              isRequired
              fontSize="sm"
              placeholder="Enter your new password"
              mb="24px"
              size="lg"
              type={show ? "text" : "password"}
              variant="auth"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <InputRightElement display="flex" alignItems="center" mt="4px">
              <Icon
                color={textColorSecondary}
                _hover={{ cursor: "pointer" }}
                as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
                onClick={() => setShow((prev) => !prev)}
              />
            </InputRightElement>
          </InputGroup>

          <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor}>
            OTP Code<Text color={brandStars}>*</Text>
          </FormLabel>
          <Input
            isRequired
            fontSize="sm"
            placeholder="Enter the recovery code"
            mb="24px"
            size="lg"
            type="text"
            variant="auth"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <Flex justifyContent="space-between" align="center" mb="24px">
            <Text color="red.500" fontSize="sm" fontWeight="500">
              OTP expires in: {formatTime(otpTimer)}
            </Text>
          </Flex>

          <Button variant="brand" fontWeight="600" w="100%" h="52px" mb="24px" onClick={handleSend}>
            Update password
          </Button>
        </FormControl>
      </AuthPanel>
    </DefaultAuth>
  );
}

export default VerifyForgot;
