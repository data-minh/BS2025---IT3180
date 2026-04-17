import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import theme from "theme/theme";
import SignIn from "views/auth/signIn";

test("sign in screen uses MP Group portal copy", () => {
  render(
    <MemoryRouter>
      <ChakraProvider theme={theme}>
        <SignIn />
      </ChakraProvider>
    </MemoryRouter>
  );

  expect(screen.getByText(/MP Group Residence Portal/i)).toBeInTheDocument();
  expect(screen.queryByPlaceholderText(/mail@simmmple\.com/i)).not.toBeInTheDocument();
});
