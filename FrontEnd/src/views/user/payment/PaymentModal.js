import {
  Box,
  Button,
  Grid,
  GridItem,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useMemo, useState } from 'react';
import axios from 'axios';
import StatusBadge from 'components/data-display/StatusBadge';
import { formatShortDate, formatVnd } from 'utils/formatters';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const DetailRow = ({ label, value }) => (
  <GridItem>
    <Text
      mb="2"
      fontSize="xs"
      fontWeight="600"
      letterSpacing="0.12em"
      textTransform="uppercase"
      color="warmNeutral.500"
    >
      {label}
    </Text>
    {typeof value === 'string' || typeof value === 'number' ? (
      <Text color="warmNeutral.800" fontSize="md" fontWeight="600">
        {value || '--'}
      </Text>
    ) : (
      value
    )}
  </GridItem>
);

const buildFakeQrDataUrl = (bill, paymentReference) => {
  const amount = formatVnd(bill?.amount);
  const seedSource = `${paymentReference}-${bill?.id || 0}-${bill?.amount || 0}`;
  let seed = 0;
  for (let index = 0; index < seedSource.length; index += 1) {
    seed = (seed * 31 + seedSource.charCodeAt(index)) % 2147483647;
  }

  const matrixSize = 25;
  const cell = 10;
  const canvasWidth = 420;
  const canvasHeight = 460;
  const qrSize = matrixSize * cell;
  const framePadding = 10;
  const marginX = Math.round((canvasWidth - qrSize) / 2);
  const marginY = 44;
  const modules = Array.from({ length: matrixSize }, () =>
    Array.from({ length: matrixSize }, () => false),
  );

  const drawFinder = (startRow, startCol) => {
    for (let row = 0; row < 7; row += 1) {
      for (let col = 0; col < 7; col += 1) {
        const isOuter =
          row === 0 || row === 6 || col === 0 || col === 6;
        const isInner =
          row >= 2 && row <= 4 && col >= 2 && col <= 4;
        modules[startRow + row][startCol + col] = isOuter || isInner;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, matrixSize - 7);
  drawFinder(matrixSize - 7, 0);

  for (let index = 8; index < matrixSize - 8; index += 1) {
    modules[6][index] = index % 2 === 0;
    modules[index][6] = index % 2 === 0;
  }

  const inReservedArea = (row, col) => {
    const inTopLeft = row <= 7 && col <= 7;
    const inTopRight = row <= 7 && col >= matrixSize - 8;
    const inBottomLeft = row >= matrixSize - 8 && col <= 7;
    const inTiming = row === 6 || col === 6;
    return inTopLeft || inTopRight || inBottomLeft || inTiming;
  };

  const nextRandomBit = () => {
    seed = (seed * 48271) % 2147483647;
    return seed % 2 === 0;
  };

  for (let row = 0; row < matrixSize; row += 1) {
    for (let col = 0; col < matrixSize; col += 1) {
      if (!inReservedArea(row, col)) {
        modules[row][col] = nextRandomBit();
      }
    }
  }

  const darkModules = modules
    .flatMap((row, rowIndex) =>
      row.map((filled, colIndex) =>
        filled
          ? `<rect x="${marginX + colIndex * cell}" y="${
              marginY + rowIndex * cell
            }" width="${cell}" height="${cell}" rx="1.5" fill="#111111" />`
          : "",
      ),
    )
    .join("");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${canvasWidth}" height="${canvasHeight}" viewBox="0 0 ${canvasWidth} ${canvasHeight}">
      <rect width="${canvasWidth}" height="${canvasHeight}" rx="28" fill="#fcfaf6"/>
      <rect x="20" y="20" width="${canvasWidth - 40}" height="${canvasHeight - 40}" rx="24" fill="#ffffff" stroke="#eadbb8" stroke-width="3"/>
      <rect x="${marginX - framePadding}" y="${marginY - framePadding}" width="${qrSize + framePadding * 2}" height="${qrSize + framePadding * 2}" rx="18" fill="#ffffff" stroke="#f1e4c8" stroke-width="2"/>
      ${darkModules}
      <text x="${canvasWidth / 2}" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="21" font-weight="700" fill="#111111">MP GROUP DEMO PAY</text>
      <text x="${canvasWidth / 2}" y="386" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="600" fill="#5f564a">STK / REF</text>
      <text x="${canvasWidth / 2}" y="408" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#3f3321">${paymentReference}</text>
      <text x="${canvasWidth / 2}" y="430" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#9b7a1d">${amount}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const PaymentModal = ({ isOpen, onClose, bill, onPaid }) => {
  const toast = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const paymentReference =
    bill?.paymentReferenceCode || bill?.paymentReference || bill?.referenceCode || '--';
  const rawQrCodeUrl = bill?.qrCodeUrl || bill?.paymentQrUrl || '';
  const qrCodeUrl = useMemo(() => {
    if (rawQrCodeUrl && /\.(png|jpg|jpeg|gif|webp|svg)(\?|$)/i.test(rawQrCodeUrl)) {
      return rawQrCodeUrl;
    }

    return buildFakeQrDataUrl(bill, paymentReference);
  }, [bill, paymentReference, rawQrCodeUrl]);
  const description =
    bill?.description ||
    'Review the billing reference and complete payment through your usual bank or wallet app.';

  const handleConfirmPayment = async () => {
    if (!bill?.id || bill?.status === 'PAID' || isSubmitting) {
      onClose();
      return;
    }

    try {
      setIsSubmitting(true);
      const token = localStorage.getItem('token');
      await axios.post(
        `${API_BASE_URL}/api/bills/${bill.id}/mark-paid`,
        {},
        token
          ? {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          : undefined,
      );

      toast({
        title: 'Payment simulated successfully',
        description: `Bill #${bill.id} is now marked as paid.`,
        status: 'success',
        duration: 2500,
        isClosable: true,
      });

      if (typeof onPaid === 'function') {
        await onPaid();
      }
      onClose();
    } catch (error) {
      console.error('Error simulating payment:', error);
      toast({
        title: 'Payment simulation failed',
        description: 'The bill could not be marked as paid.',
        status: 'error',
        duration: 2500,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay bg="rgba(42, 32, 14, 0.28)" />
      <ModalContent
        borderRadius="28px"
        bg="rgba(255,255,255,0.98)"
        border="1px solid rgba(184,137,30,0.12)"
        boxShadow="0 24px 50px rgba(63,48,24,0.12)"
      >
        <ModalHeader>
          <Text
            fontFamily="'Fraunces', serif"
            fontSize="2xl"
            fontWeight="700"
            color="warmNeutral.900"
          >
            Payment details
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack align="stretch" spacing="6">
            <Box
              borderRadius="24px"
              bg="linear-gradient(135deg, rgba(184,137,30,0.12), rgba(247,241,231,0.95))"
              border="1px solid rgba(184,137,30,0.12)"
              p="6"
            >
              <Text
                mb="2"
                fontSize="xs"
                fontWeight="700"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="brand.700"
              >
                Bill summary
              </Text>
              <Text fontSize="2xl" fontWeight="700" color="warmNeutral.900">
                {formatVnd(bill?.amount)}
              </Text>
              <Text mt="2" color="warmNeutral.600">
                {description}
              </Text>
            </Box>

            <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap="5">
              <DetailRow label="Bill ID" value={bill?.id} />
              <DetailRow label="Due date" value={formatShortDate(bill?.dueDate)} />
              <DetailRow label="Bill type" value={bill?.billType || '--'} />
              <DetailRow
                label="Status"
                value={<StatusBadge value={bill?.status || 'PENDING'} />}
              />
              <DetailRow label="Reference code" value={paymentReference} />
              <DetailRow label="Created at" value={formatShortDate(bill?.createdAt)} />
            </Grid>

            <Box
              borderRadius="24px"
              border="1px dashed rgba(184,137,30,0.35)"
              bg="warmNeutral.50"
              p="5"
            >
              <Text
                mb="2"
                fontSize="xs"
                fontWeight="700"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="brand.700"
              >
                Payment instructions
              </Text>
              <Text color="warmNeutral.700">
                Use the reference code above when paying. If a QR code is available,
                scan it in your banking app to speed up the transfer confirmation.
              </Text>
              <Text mt="3" color="warmNeutral.600" fontSize="sm">
                {rawQrCodeUrl
                  ? 'Scan the QR code below in your banking app or use the reference code above.'
                  : 'Demo mode: a local MP Group QR has been generated so you can simulate payment.'}
              </Text>
              <Box
                mt="5"
                mx="auto"
                w={{ base: "100%", sm: "320px" }}
                maxW="100%"
                borderRadius="24px"
                bg="white"
                border="1px solid rgba(184,137,30,0.10)"
                boxShadow="0 12px 28px rgba(63,48,24,0.08)"
                p={{ base: "3", sm: "4" }}
              >
                <Image
                  src={qrCodeUrl}
                  alt={`QR code for bill ${bill?.id || ''}`}
                  w="100%"
                  maxW="320px"
                  mx="auto"
                  objectFit="contain"
                  borderRadius="20px"
                />
              </Box>
            </Box>
          </VStack>
        </ModalBody>
        <ModalFooter gap="3">
          <Button variant="lightBrand" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="brand"
            onClick={handleConfirmPayment}
            isLoading={isSubmitting}
            loadingText="Confirming"
          >
            {bill?.status === 'PAID' ? 'Already Paid' : 'Simulate Payment'}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default PaymentModal;
