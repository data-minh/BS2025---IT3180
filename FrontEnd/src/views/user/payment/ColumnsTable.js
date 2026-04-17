import {
  Box,
  Button,
  Flex,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  useDisclosure,
} from '@chakra-ui/react';
import * as React from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import DataTableShell from 'components/tables/DataTableShell';
import StatusBadge from 'components/data-display/StatusBadge';
import { formatEnumLabel, formatShortDate, formatVnd } from 'utils/formatters';
import PaymentModal from './PaymentModal';

const columnHelper = createColumnHelper();

export default function BillPaymentTable({ tableData, columnsConfig, refreshData }) {
  const [sorting, setSorting] = React.useState([]);
  const textColor = useColorModeValue('secondaryGray.900', 'white');
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.100');
  const [data, setData] = React.useState([]);
  const [originalData, setOriginalData] = React.useState([]);
  const [currentPage, setCurrentPage] = React.useState(1);
  const rowsPerPage = 5;
  const [selectedBill, setSelectedBill] = React.useState(null);
  const [selectedContent, setSelectedContent] = React.useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const contentDisclosure = useDisclosure();
  const [searchTerm, setSearchTerm] = React.useState('');

  React.useEffect(() => {
    if (Array.isArray(tableData)) {
      setOriginalData(tableData);
      setData(tableData);
    }
  }, [tableData]);

  React.useEffect(() => {
    if (searchTerm.trim() === '') {
      setData(originalData);
    } else {
      setData(
        originalData.filter((item) =>
          Object.values(item).some((value) =>
            String(value).toLowerCase().includes(searchTerm.toLowerCase()),
          ),
        ),
      );
    }
    setCurrentPage(1);
  }, [searchTerm, originalData]);

  const generateColumns = (config) => {
    const dataColumns = config.map(({ Header, accessor }) =>
      columnHelper.accessor(accessor, {
        id: accessor,
        header: () => (
          <Text fontSize={{ sm: '10px', lg: '12px' }} color="gray.400">
            {Header}
          </Text>
        ),
        cell: (info) => {
          const value = info.getValue();

          if (accessor === 'status') {
            return <StatusBadge value={value} />;
          }

          if (accessor === 'billType') {
            return (
              <Text color={textColor} fontSize="sm" fontWeight="700">
                {formatEnumLabel(value)}
              </Text>
            );
          }

          if (accessor === 'amount') {
            return (
              <Text color={textColor} fontSize="sm" fontWeight="700">
                {formatVnd(value)}
              </Text>
            );
          }

          if (accessor === 'dueDate' || accessor === 'createdAt') {
            return (
              <Text color={textColor} fontSize="sm" fontWeight="700">
                {formatShortDate(value)}
              </Text>
            );
          }

          if (accessor === 'content' || accessor === 'description') {
            const content = String(value || '');
            if (content.length > 180) {
              return (
                <Flex align="center" wrap="wrap">
                  <Text color={textColor} fontSize="sm" fontWeight="700" width="100%">
                    {content.slice(0, 180)}...{' '}
                    <Link
                      color="brand.600"
                      fontSize="sm"
                      textDecor="underline"
                      onClick={() => {
                        setSelectedContent(content);
                        contentDisclosure.onOpen();
                      }}
                    >
                      View more
                    </Link>
                  </Text>
                </Flex>
              );
            }
          }

          return (
            <Text color={textColor} fontSize="sm" fontWeight="700">
              {String(value ?? '--')}
            </Text>
          );
        },
      }),
    );

    const actionColumn = columnHelper.display({
      id: 'action',
      header: () => (
        <Text fontSize={{ sm: '10px', lg: '12px' }} color="gray.400">
          ACTION
        </Text>
      ),
      cell: (info) => {
        const row = info.row.original;

        return (
          <Button
            variant="lightBrand"
            fontSize="sm"
            fontWeight="600"
            borderRadius="12px"
            px="15px"
            py="5px"
            onClick={() => {
              setSelectedBill(row);
              onOpen();
            }}
          >
            {row.status === 'PAID' ? 'Receipt' : 'Pay Now'}
          </Button>
        );
      },
    });

    return [...dataColumns, actionColumn];
  };

  const columns = generateColumns(columnsConfig);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const totalPages = Math.ceil(table.getRowModel().rows.length / rowsPerPage);
  const paginatedRows = table
    .getRowModel()
    .rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <DataTableShell
      header={
        <Box>
          <Text color="warmNeutral.900" fontSize="22px" fontWeight="700" lineHeight="100%">
            Open bills
          </Text>
          <Text mt="2" color="warmNeutral.600">
            Select a bill to inspect payment details and QR information.
          </Text>
        </Box>
      }
      searchValue={searchTerm}
      onSearchChange={(e) => setSearchTerm(e.target.value)}
      searchPlaceholder="Search bills by type, status, or reference"
    >
      <Table variant="simple" color="gray.500" mb="24px" mt="12px">
        <Thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <Tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <Th
                  key={header.id}
                  pe="10px"
                  borderColor={borderColor}
                  cursor="pointer"
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <Flex
                    justifyContent="space-between"
                    align="center"
                    fontSize={{ sm: '10px', lg: '12px' }}
                    color="gray.400"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </Flex>
                </Th>
              ))}
            </Tr>
          ))}
        </Thead>
        <Tbody>
          {paginatedRows.map((row) => (
            <Tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <Td
                  key={cell.id}
                  fontSize={{ sm: '14px' }}
                  minW={{ sm: '150px', md: '200px', lg: 'auto' }}
                  borderColor="transparent"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Td>
              ))}
            </Tr>
          ))}
        </Tbody>
      </Table>

      <Flex justifyContent="center" mt={4} mb={4}>
        <Button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          isDisabled={currentPage === 1}
          mr={2}
        >
          Previous
        </Button>
        {[...Array(totalPages)].map((_, index) => (
          <Button
            key={index + 1}
            onClick={() => setCurrentPage(index + 1)}
            variant={currentPage === index + 1 ? 'solid' : 'outline'}
            mx={1}
          >
            {index + 1}
          </Button>
        ))}
        <Button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          isDisabled={currentPage === totalPages}
          ml={2}
        >
          Next
        </Button>
      </Flex>

      <PaymentModal
        isOpen={isOpen}
        onClose={onClose}
        bill={selectedBill}
        onPaid={refreshData}
      />

      <Modal
        isOpen={contentDisclosure.isOpen}
        onClose={contentDisclosure.onClose}
        size="2xl"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Full bill details</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text>{selectedContent}</Text>
          </ModalBody>
          <ModalFooter>
            <Button variant="darkBrand" color="white" onClick={contentDisclosure.onClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </DataTableShell>
  );
}
