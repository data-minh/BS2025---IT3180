import React, { useState } from "react";
import { WarningIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  Icon,
  Input,
  InputGroup,
  InputRightElement,
  Select,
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

function SignUp() {
  const navigate = useNavigate();
  const toast = useToast();
  const textColor = useColorModeValue("warmNeutral.900", "white");
  const textColorSecondary = useColorModeValue("warmNeutral.600", "secondaryGray.600");
  const textColorBrand = useColorModeValue("brand.600", "white");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const [show, setShow] = useState(false);
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState([]);

  const handleSignUp = async () => {
    setError([]);

    if (!name.trim() || !password.trim()) {
      setError(["Username and password must not be empty."]);
      return;
    }

    const requestBody = {
      fullName,
      email,
      phone,
      age,
      gender,
      name,
      password,
      apartmentNumbers: null,
    };

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
        credentials: "include",
      });

      const rawData = await response.json();

      if (rawData.message === "User saved to session successfully!") {
        await fetch(`${API_BASE_URL}/api/auth/resend-otp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        });

        toast({
          title: "Registration successful",
          description: "Sending your verification code.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });

        localStorage.clear();
        setTimeout(() => {
          navigate("/auth/verify");
        }, 1000);
        return;
      }

      const errorMessages =
        rawData && typeof rawData === "object" && rawData.errors
          ? Object.values(rawData.errors)
          : ["Verification failed"];
      setError(errorMessages);
    } catch (err) {
      console.error("Fetch Error:", err);
      const errorMessage =
        err.message.includes("Failed to fetch") || err.message.includes("NetworkError")
          ? "Error in server, please try later."
          : err.message;
      setError(errorMessage.includes(" | ") ? errorMessage.split(" | ") : [errorMessage]);
    }
  };

  const fieldLabel = (label) => (
    <FormLabel display="flex" fontSize="sm" fontWeight="600" color={textColor} mb="8px">
      {label}
      <Text color={brandStars}>*</Text>
    </FormLabel>
  );

  return (
    <DefaultAuth>
      <AuthPanel
        eyebrow="Account creation"
        title="Create your MP Group account"
        description="Register once to access billing, apartment context, and resident services in the residence portal."
        aside={
          <Box
            borderRadius="32px"
            bg="rgba(255,255,255,0.68)"
            border="1px solid rgba(184,137,30,0.14)"
            p="10"
            w="100%"
          >
            <Text fontFamily="'Fraunces', serif" fontSize="4xl" fontWeight="700">
              Resident access with one verified identity
            </Text>
            <Text mt="4" color="warmNeutral.600" maxW="lg">
              Complete your profile once, verify your email, and continue inside a
              portal designed for apartment residents and administrators.
            </Text>
          </Box>
        }
      >
        <FormControl>
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="5">
            <Box>
              {fieldLabel("Username")}
              <Input
                isRequired
                variant="auth"
                type="text"
                placeholder="Choose a username"
                mb="24px"
                size="lg"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              {fieldLabel("Password")}
              <InputGroup size="md">
                <Input
                  isRequired
                  placeholder="Create a secure password"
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

              {fieldLabel("Email")}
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

              {fieldLabel("Phone")}
              <Input
                isRequired
                variant="auth"
                type="text"
                placeholder="Enter your phone number"
                mb="24px"
                size="lg"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </Box>

            <Box>
              {fieldLabel("Full name")}
              <Input
                isRequired
                variant="auth"
                type="text"
                placeholder="Enter your full name"
                mb="24px"
                size="lg"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />

              {fieldLabel("Age")}
              <Input
                isRequired
                variant="auth"
                type="text"
                placeholder="Enter your age"
                mb="24px"
                size="lg"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />

              {fieldLabel("Gender")}
              <Select
                isRequired
                variant="auth"
                placeholder="Select gender"
                mb="24px"
                size="lg"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </Select>

              <Flex align="center" mb="24px">
                <Checkbox id="terms" colorScheme="yellow" me="10px" />
                <Text fontSize="sm" color={textColor}>
                  I agree to the
                  <Text as="span" color={textColorBrand} fontWeight="600" ms="4px">
                    portal terms
                  </Text>
                </Text>
              </Flex>
            </Box>
          </Grid>

          <Button
            fontSize="sm"
            variant="brand"
            fontWeight="600"
            w="100%"
            h="52px"
            mb="24px"
            onClick={handleSignUp}
          >
            Create account
          </Button>

          {error.length > 0 ? (
            <Box mb="4">
              {error.map((errMsg, index) => (
                <Text key={index} fontSize="sm" fontWeight="bold" color="red.500" display="flex" alignItems="center">
                  <WarningIcon boxSize={4} color="red.500" mr={2} />
                  {errMsg}
                </Text>
              ))}
            </Box>
          ) : null}
        </FormControl>
      </AuthPanel>
    </DefaultAuth>
  );
}

export default SignUp;
