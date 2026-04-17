import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import theme from "theme/theme";
import SidebarBrand from "components/sidebar/components/Brand";
import HeaderLinks from "components/navbar/NavbarLinksAdmin";

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve({ unreadNotifications: null, readNotifications: null }),
    })
  );
});

afterEach(() => {
  jest.resetAllMocks();
});

test("sidebar renders MP Group branding instead of Horizon logo", () => {
  render(
    <MemoryRouter>
      <ChakraProvider theme={theme}>
        <SidebarBrand />
      </ChakraProvider>
    </MemoryRouter>
  );

  expect(screen.getByText("MP Group")).toBeInTheDocument();
});

test("navbar no longer shows Horizon purchase CTAs", () => {
  render(
    <MemoryRouter>
      <ChakraProvider theme={theme}>
        <HeaderLinks />
      </ChakraProvider>
    </MemoryRouter>
  );

  expect(screen.queryByText(/Buy Horizon UI PRO/i)).not.toBeInTheDocument();
});
