import React, { useEffect, useState } from "react";
import { WarningIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Checkbox,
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
import { NavLink, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { RiEyeCloseLine } from "react-icons/ri";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp * 1000 < Date.now();
  } catch (e) {
    return true;
  }
};

function SignIn() {
  const navigate = useNavigate();
  const toast = useToast();
  const textColor = useColorModeValue("warmNeutral.900", "white");
  const textColorSecondary = useColorModeValue("warmNeutral.600", "secondaryGray.600");
  const textColorBrand = useColorModeValue("brand.600", "white");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !isTokenExpired(token)) {
      try {
        const tokenPayload = jwtDecode(token);
        toast({
          title: "Session active",
          description: "Redirecting to your workspace.",
          status: "info",
          duration: 2000,
          isClosable: true,
        });
        setTimeout(() => {
          if (tokenPayload.role === "ROLE_ADMIN") {
            navigate("/admin/data-tables");
          } else if (tokenPayload.role === "ROLE_USER") {
            navigate("/user/profile");
          }
        }, 1000);
      } catch (decodeError) {
        console.error("Token decoding error:", decodeError);
        localStorage.removeItem("token");
      }
    }
  }, [navigate, toast]);

  const handleLogin = async () => {
    setError("");

    if (!name.trim() || !password.trim()) {
      setError("Username and password must not be empty.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password }),
      });

      const rawData = await response.text();
      let data;
      try {
        data = JSON.parse(rawData);
      } catch (jsonError) {
        data = { token: rawData };
      }

      if (!response.ok) {
        throw new Error(data.message || "You provided wrong information!");
      }

      if (!data.token) {
        throw new Error("Token does not exist in server response");
      }

      localStorage.setItem("token", data.token);

      const tokenPayload = jwtDecode(data.token);
      toast({
        title: "Access granted",
        description: "Opening your residence workspace.",
        status: "success",
        duration: 2000,
        isClosable: true,
      });

      setTimeout(() => {
        if (tokenPayload.role === "ROLE_ADMIN") {
          navigate("/admin/data-tables");
        } else if (tokenPayload.role === "ROLE_USER") {
          navigate("/user/profile");
        } else {
          setError("Invalid role");
        }
      }, 1000);
    } catch (err) {
      setError(`Error: ${err.message}`);
      console.error("Fetch Error:", err);
    }
  };

  return (
    <DefaultAuth>
      <AuthPanel
        eyebrow="Secure access"
        title="MP Group Residence Portal"
        description="Sign in to manage apartments, bills, and resident requests in one premium workspace."
        aside={
          <Box
            borderRadius="32px"
            bg="rgba(255,255,255,0.68)"
            border="1px solid rgba(184,137,30,0.14)"
            p="10"
            w="100%"
            display="flex"
            alignItems="end"
          >
            <Box>
              <Text fontFamily="'Fraunces', serif" fontSize="4xl" fontWeight="700">
                Premium residence operations
              </Text>
              <Text mt="4" color="warmNeutral.600" maxW="md">
                Billing oversight, resident support, and apartment administration stay
                in one secure portal.
              </Text>
            </Box>
          </Box>
        }
      >
        <Flex direction="column" gap="6">
          <FormControl>
            <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor}>
              Username<Text color={brandStars}>*</Text>
            </FormLabel>
            <Input
              isRequired
              variant="auth"
              fontSize="sm"
              type="text"
              placeholder="Enter your username"
              mb="24px"
              fontWeight="500"
              size="lg"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor}>
              Password<Text color={brandStars}>*</Text>
            </FormLabel>
            <InputGroup size="md">
              <Input
                isRequired
                fontSize="sm"
                placeholder="Enter your password"
                mb="24px"
                size="lg"
                type={show ? "text" : "password"}
                variant="auth"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              <FormControl display="flex" alignItems="center">
                <Checkbox id="remember-login" colorScheme="yellow" me="10px" />
                <FormLabel
                  htmlFor="remember-login"
                  mb="0"
                  fontWeight="normal"
                  color={textColor}
                  fontSize="sm"
                >
                  Keep me signed in
                </FormLabel>
              </FormControl>
              <NavLink to="/auth/forgot-password">
                <Text color={textColorBrand} fontSize="sm" fontWeight="600">
                  Forgot password?
                </Text>
              </NavLink>
            </Flex>

            <Button
              fontSize="sm"
              variant="brand"
              fontWeight="600"
              w="100%"
              h="52px"
              mb="24px"
              onClick={handleLogin}
            >
              Access Portal
            </Button>
          </FormControl>

          <Text color={textColorSecondary} fontWeight="400" fontSize="14px">
            Need an account?
            <NavLink to="/auth/sign-up">
              <Text color={textColorBrand} as="span" ms="5px" fontWeight="600">
                Create one now
              </Text>
            </NavLink>
          </Text>

          {error ? (
            <Text color="red.500" fontSize="md" fontWeight="bold">
              <WarningIcon boxSize={4} color="red.500" mr={2} />
              {error}
            </Text>
          ) : null}
        </Flex>
      </AuthPanel>
    </DefaultAuth>
  );
}

export default SignIn;
