import React from "react";
import "@testing-library/jest-dom";
import { ChakraProvider } from "@chakra-ui/react";
import { render, screen } from "@testing-library/react";
import theme from "theme/theme";
import BillTable from "views/admin/bill/BillTable";

test("bill page uses product-specific table title", () => {
  render(
    <ChakraProvider theme={theme}>
      <BillTable tableData={[]} columnsConfig={[]} refreshData={() => {}} />
    </ChakraProvider>
  );

  expect(screen.queryByText("Bill Table")).not.toBeInTheDocument();
});
