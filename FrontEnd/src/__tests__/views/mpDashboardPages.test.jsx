import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import theme from "theme/theme";
import AdminHomePage from "views/admin/homepage";

test("admin dashboard no longer shows BlueMoon introduction copy", () => {
  render(
    <MemoryRouter>
      <ChakraProvider theme={theme}>
        <AdminHomePage />
      </ChakraProvider>
    </MemoryRouter>
  );

  expect(screen.queryByText(/Giới thiệu về BlueMoon/i)).not.toBeInTheDocument();
});
