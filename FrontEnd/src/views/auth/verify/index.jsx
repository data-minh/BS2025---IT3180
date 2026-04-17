import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
  Icon,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import AuthPanel from "components/auth/AuthPanel";
import DefaultAuth from "layouts/auth/Default";
import { NavLink, useNavigate } from "react-router-dom";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { RiEyeCloseLine } from "react-icons/ri";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

function VerifySignUp() {
  const navigate = useNavigate();
  const toast = useToast();
  const textColor = useColorModeValue("warmNeutral.900", "white");
  const textColorSecondary = useColorModeValue("warmNeutral.600", "secondaryGray.600");
  const textColorBrand = useColorModeValue("brand.600", "white");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const [show, setShow] = useState(false);
  const [otp, setOtp] = useState("");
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
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ otp }),
      });

      const data = await response.json();
      if (data.message === "Xác thực thành công!") {
        toast({
          title: "Registration confirmed",
          status: "success",
          duration: 1500,
          isClosable: true,
        });
        localStorage.clear();
        setTimeout(() => navigate("/auth/sign-in"), 1000);
        return;
      }

      if (data.message === "Phiên đăng ký đã hết hạn!") {
        toast({
          title: "Verification failed",
          description: "Session is outdated.",
          status: "error",
          duration: 2000,
          isClosable: true,
        });
        localStorage.clear();
        setTimeout(() => navigate("/auth/sign-up"), 1000);
        return;
      }

      toast({
        title: "Verification failed",
        description: "OTP is invalid. Please try again.",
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

  const handleResend = async () => {
    const response = await fetch(`${API_BASE_URL}/api/auth/resend-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
    const data = await response.json();
    if (data.message === "OTP đã được gửi lại!") {
      toast({
        title: "OTP resent",
        status: "success",
        duration: 1000,
        isClosable: true,
      });
      setOtpTimer(240);
    }
  };

  return (
    <DefaultAuth>
      <AuthPanel
        eyebrow="Registration check"
        title="Confirm your registration"
        description="Enter the email verification code to complete account creation for the residence portal."
        aside={
          <Box borderRadius="32px" bg="rgba(255,255,255,0.68)" border="1px solid rgba(184,137,30,0.14)" p="10" w="100%">
            <Text fontFamily="'Fraunces', serif" fontSize="4xl" fontWeight="700">
              Verification keeps resident access secure
            </Text>
            <Text mt="4" color="warmNeutral.600">
              Use the latest code sent to your email to activate your MP Group
              portal account.
            </Text>
          </Box>
        }
      >
        <FormControl>
          <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor}>
            OTP Code<Text color={brandStars}>*</Text>
          </FormLabel>
          <InputGroup size="md">
            <Input
              isRequired
              fontSize="sm"
              placeholder="Enter the verification code"
              mb="24px"
              size="lg"
              type={show ? "text" : "password"}
              variant="auth"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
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

          <Flex justifyContent="space-between" align="center" mb="24px">
            <Text color="red.500" fontSize="sm" fontWeight="500">
              OTP expires in: {formatTime(otpTimer)}
            </Text>
            <Text color={textColorBrand} fontSize="sm" fontWeight="600" cursor="pointer" onClick={handleResend}>
              Resend code
            </Text>
          </Flex>

          <Button variant="brand" fontWeight="600" w="100%" h="52px" mb="24px" onClick={handleSend}>
            Confirm account
          </Button>

          <Text color={textColorSecondary} fontWeight="400" fontSize="14px">
            Need to start again?
            <NavLink to="/auth/sign-up">
              <Text color={textColorBrand} as="span" ms="5px" fontWeight="600">
                Return to sign up
              </Text>
            </NavLink>
          </Text>
        </FormControl>
      </AuthPanel>
    </DefaultAuth>
  );
}

export default VerifySignUp;
