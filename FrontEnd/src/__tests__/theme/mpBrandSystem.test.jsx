import React from "react";
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "theme/theme";
import BrandMark from "components/brand/BrandMark";
import StatusBadge from "components/data-display/StatusBadge";

describe("MP brand system", () => {
  test("exposes the MP gold brand color", () => {
    expect(theme.colors.brand[500]).toBe("#B8891E");
  });

  test("uses the warm light body background", () => {
    expect(theme.colors.warmNeutral[100]).toBe("#F7F1E7");
    expect(typeof theme.styles.global.body.bg).toBe("function");
  });

  test("renders the MP Group brand mark", () => {
    render(
      <ChakraProvider theme={theme}>
        <BrandMark />
      </ChakraProvider>
    );

    expect(screen.getByText("MP Group")).toBeInTheDocument();
  });

  test("normalizes PAID status text in the badge", () => {
    render(
      <ChakraProvider theme={theme}>
        <StatusBadge value="PAID" />
      </ChakraProvider>
    );

    expect(screen.getByText("Paid")).toBeInTheDocument();
  });
});
