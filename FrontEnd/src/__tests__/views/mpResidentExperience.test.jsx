import React from "react";
import "@testing-library/jest-dom";
import { ChakraProvider } from "@chakra-ui/react";
import { render, screen } from "@testing-library/react";
import theme from "theme/theme";
import PaymentModal from "views/user/payment/PaymentModal";

jest.mock("axios", () => ({
  post: jest.fn(() => Promise.resolve({ data: { status: "success" } })),
}));

test("payment modal shows demo payment controls and qr fallback", () => {
  render(
    <ChakraProvider theme={theme}>
      <PaymentModal
        isOpen
        onClose={() => {}}
        bill={{
          id: 12,
          amount: 2400000,
          status: "UNPAID",
          paymentReferenceCode: "RF12",
          qrCodeUrl: "",
          dueDate: "2026-04-30",
        }}
      />
    </ChakraProvider>
  );

  expect(screen.getByText(/payment details/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /simulate payment/i })).toBeInTheDocument();
  expect(screen.getByAltText(/qr code for bill 12/i)).toBeInTheDocument();
});
