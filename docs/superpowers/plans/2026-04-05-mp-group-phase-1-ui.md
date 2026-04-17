# MP Group Phase 1 UI Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand and redesign the full existing frontend into a coherent MP Group premium light-theme product without changing backend contracts or business logic.

**Architecture:** The implementation keeps the current React + Chakra route and data-fetch structure, but replaces Horizon UI visual identity with a new brand system built from shared theme tokens, layout primitives, navigation components, and data-page wrappers. Business screens will be upgraded in-place to use the new primitives so admin, resident, auth, and payment views all feel like one product while preserving current APIs and workflows.

**Tech Stack:** React 18, Chakra UI 2, React Router 6, React Testing Library, Jest, Axios, existing Spring Boot APIs

---

## File Structure Map

### Shared Brand and Layout Units

- Create `FrontEnd/src/components/brand/BrandMark.js`
  - MP Group monogram + wordmark used by sidebar, auth, and page headers.
- Create `FrontEnd/src/components/layout/PageHeader.js`
  - Shared page title, eyebrow, summary, action-slot wrapper.
- Create `FrontEnd/src/components/layout/SectionCard.js`
  - Shared premium section shell for dashboards, forms, and info blocks.
- Create `FrontEnd/src/components/data-display/StatusBadge.js`
  - Shared badge renderer for `PAID`, `UNPAID`, `OVERDUE`, `ACTIVE`, and related states.
- Create `FrontEnd/src/components/data-display/MetricCard.js`
  - Shared top-line metric surface for dashboards and profile summaries.
- Create `FrontEnd/src/components/tables/DataTableShell.js`
  - Shared container for table title, toolbar, search, filters, pagination shell.

### Theme and App Chrome

- Modify `FrontEnd/public/index.html`
- Modify `FrontEnd/src/theme/styles.js`
- Modify `FrontEnd/src/theme/theme.js`
- Modify `FrontEnd/src/theme/components/button.js`
- Modify `FrontEnd/src/theme/components/badge.js`
- Modify `FrontEnd/src/theme/components/input.js`
- Modify `FrontEnd/src/theme/additions/card/card.js`
- Modify `FrontEnd/src/routes.js`
- Modify `FrontEnd/src/layouts/admin/index.js`
- Modify `FrontEnd/src/layouts/user/index.js`
- Modify `FrontEnd/src/layouts/auth/Default.js`
- Modify `FrontEnd/src/components/navbar/NavbarAdmin.js`
- Modify `FrontEnd/src/components/navbar/NavbarLinksAdmin.js`
- Modify `FrontEnd/src/components/sidebar/Sidebar.js`
- Modify `FrontEnd/src/components/sidebar/components/Brand.js`
- Modify `FrontEnd/src/components/sidebar/components/Content.js`
- Modify `FrontEnd/src/components/sidebar/components/Links.js`
- Modify `FrontEnd/src/components/sidebar/components/SidebarCard.js`

### Auth, Dashboard, Data, Profile, and Payment Screens

- Modify all auth screens under `FrontEnd/src/views/auth/*`
- Modify `FrontEnd/src/views/admin/homepage/index.jsx`
- Modify `FrontEnd/src/views/user/homepage/index.jsx`
- Modify admin bill, apartment, and user screens under `FrontEnd/src/views/admin/bill/*`, `FrontEnd/src/views/admin/apartment/*`, `FrontEnd/src/views/admin/user/*`
- Modify profile and payment screens under `FrontEnd/src/views/admin/profile/*`, `FrontEnd/src/views/user/profile/*`, `FrontEnd/src/views/user/payment/*`

### Test Files

- Create `FrontEnd/src/__tests__/theme/mpBrandSystem.test.jsx`
- Create `FrontEnd/src/__tests__/layouts/mpShell.test.jsx`
- Create `FrontEnd/src/__tests__/auth/mpAuthScreens.test.jsx`
- Create `FrontEnd/src/__tests__/views/mpDashboardPages.test.jsx`
- Create `FrontEnd/src/__tests__/views/mpAdminDataPages.test.jsx`
- Create `FrontEnd/src/__tests__/views/mpResidentExperience.test.jsx`

### Shared Helper

- Create `FrontEnd/src/utils/formatters.js`
  - Shared date, VND amount, and enum label formatting helpers.

## Implementation Notes

- Keep route paths unchanged in Phase 1, even if labels change.
- Keep existing API endpoints unchanged.
- Remove template-only menu items even if that reduces chrome surface area.
- Keep search only where it actually affects current page data.
- User payment redesign may expose QR/reference/status data already present in bill rows, but must not add new payment submission logic in this phase.

### Task 1: Build the MP Group Brand System

**Files:**
- Create: `FrontEnd/src/components/brand/BrandMark.js`
- Create: `FrontEnd/src/components/layout/PageHeader.js`
- Create: `FrontEnd/src/components/layout/SectionCard.js`
- Create: `FrontEnd/src/components/data-display/StatusBadge.js`
- Create: `FrontEnd/src/components/data-display/MetricCard.js`
- Create: `FrontEnd/src/components/tables/DataTableShell.js`
- Create: `FrontEnd/src/utils/formatters.js`
- Create: `FrontEnd/src/__tests__/theme/mpBrandSystem.test.jsx`
- Modify: `FrontEnd/public/index.html`
- Modify: `FrontEnd/src/theme/styles.js`
- Modify: `FrontEnd/src/theme/theme.js`
- Modify: `FrontEnd/src/theme/components/button.js`
- Modify: `FrontEnd/src/theme/components/badge.js`
- Modify: `FrontEnd/src/theme/components/input.js`
- Modify: `FrontEnd/src/theme/additions/card/card.js`

- [ ] **Step 1: Write the failing theme and brand tests**

```jsx
import theme from "../../theme/theme";
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import BrandMark from "../../components/brand/BrandMark";
import StatusBadge from "../../components/data-display/StatusBadge";

describe("MP Group brand system", () => {
  it("exposes the MP gold palette", () => {
    expect(theme.colors.brand.500).toBe("#B8891E");
    expect(theme.styles.global.body.bg({ colorMode: "light" })).toBe("#F7F1E7");
  });

  it("renders MP Group branding", () => {
    render(<ChakraProvider theme={theme}><BrandMark /></ChakraProvider>);
    expect(screen.getByText("MP Group")).toBeInTheDocument();
  });

  it("renders semantic payment states", () => {
    render(<ChakraProvider theme={theme}><StatusBadge value="PAID" /></ChakraProvider>);
    expect(screen.getByText("Paid")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the theme test to verify it fails before implementation**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/theme/mpBrandSystem.test.jsx`
Expected: FAIL because `BrandMark`, `StatusBadge`, and the new brand tokens do not exist yet.

- [ ] **Step 3: Replace Horizon theme tokens with MP Group tokens and premium font loading**

Add fonts to `FrontEnd/public/index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap" rel="stylesheet" />
```

Replace the core palette in `FrontEnd/src/theme/styles.js`:

```js
brand: { 50: "#FFF8E8", 100: "#F6E7BE", 200: "#E9CA7A", 300: "#D9AE43", 400: "#C99624", 500: "#B8891E", 600: "#8F6A14", 700: "#694C0C", 800: "#453007", 900: "#241803" },
warmNeutral: { 50: "#FCFAF6", 100: "#F7F1E7", 200: "#EDE2D1", 300: "#DCCBB2", 400: "#BFA98B", 500: "#9A866F", 600: "#766655", 700: "#55483C", 800: "#372F28", 900: "#1D1916" },
```

Update global typography and page background:

```js
body: { overflowX: "hidden", bg: mode("#F7F1E7", "navy.900")(props), color: mode("warmNeutral.800", "white")(props), fontFamily: "'Be Vietnam Pro', sans-serif" },
h1: { fontFamily: "'Fraunces', serif" },
h2: { fontFamily: "'Fraunces', serif" },
h3: { fontFamily: "'Fraunces', serif" },
```

- [ ] **Step 4: Implement the shared MP Group UI primitives**

Create `FrontEnd/src/components/brand/BrandMark.js`:

```jsx
import { Flex, Box, Text } from "@chakra-ui/react";

export default function BrandMark({ compact = false }) {
  return (
    <Flex align="center" gap={compact ? "10px" : "14px"}>
      <Box bg="brand.500" color="white" borderRadius="18px" px={compact ? "10px" : "12px"} py={compact ? "8px" : "10px"} fontWeight="800" letterSpacing="0.08em">MP</Box>
      <Flex direction="column" gap="0">
        <Text fontFamily="'Fraunces', serif" fontSize={compact ? "lg" : "xl"} fontWeight="700">MP Group</Text>
        {!compact && <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.18em" color="warmNeutral.500">Residence Portal</Text>}
      </Flex>
    </Flex>
  );
}
```

Create `FrontEnd/src/components/data-display/StatusBadge.js`:

```jsx
import { Badge } from "@chakra-ui/react";
const STATUS_MAP = {
  PAID: { label: "Paid", bg: "#E5F5EC", color: "#1E6B43" },
  UNPAID: { label: "Unpaid", bg: "#FBE7E4", color: "#9A3412" },
  OVERDUE: { label: "Overdue", bg: "#FDE7D7", color: "#B45309" },
  PENDING: { label: "Pending", bg: "#F7EFD2", color: "#8A6A11" },
};
export default function StatusBadge({ value }) {
  const config = STATUS_MAP[value] || { label: value, bg: "#EFE7DB", color: "#433D37" };
  return <Badge px="10px" py="6px" borderRadius="999px" bg={config.bg} color={config.color} textTransform="none">{config.label}</Badge>;
}
```

Create `FrontEnd/src/components/layout/PageHeader.js`:

```jsx
import { Flex, Box, Text } from "@chakra-ui/react";
export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <Flex justify="space-between" align={{ base: "start", lg: "end" }} gap="6" direction={{ base: "column", lg: "row" }}>
      <Box>
        {eyebrow && <Text textTransform="uppercase" letterSpacing="0.18em" fontSize="xs" color="brand.600" mb="3">{eyebrow}</Text>}
        <Text as="h1" fontFamily="'Fraunces', serif" fontSize={{ base: "3xl", md: "4xl" }} fontWeight="700">{title}</Text>
        {description && <Text mt="3" color="warmNeutral.600" maxW="3xl">{description}</Text>}
      </Box>
      {actions ? <Flex gap="3" wrap="wrap">{actions}</Flex> : null}
    </Flex>
  );
}
```

Create `FrontEnd/src/components/tables/DataTableShell.js`:

```jsx
import { Flex, Input } from "@chakra-ui/react";
import Card from "components/card/Card";
export default function DataTableShell({ header, toolbar, searchValue, onSearchChange, children }) {
  return (
    <Card flexDirection="column" w="100%" px="0" overflow="hidden">
      <Flex px="28px" py="24px" justify="space-between" align={{ base: "start", lg: "center" }} direction={{ base: "column", lg: "row" }} gap="4">
        {header}
        <Flex gap="3" wrap="wrap" align="center">
          {toolbar}
          <Input value={searchValue} onChange={onSearchChange} placeholder="Search" w={{ base: "100%", lg: "300px" }} bg="white" />
        </Flex>
      </Flex>
      {children}
    </Card>
  );
}
```

Create `FrontEnd/src/utils/formatters.js`:

```js
export const formatVnd = (value) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value || 0);
export const formatShortDate = (value) => value ? new Intl.DateTimeFormat("vi-VN").format(new Date(value)) : "--";
export const formatEnumLabel = (value) => String(value || "").toLowerCase().split("_").filter(Boolean).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
```

- [ ] **Step 5: Update Chakra component variants to match the premium light language**

Update `FrontEnd/src/theme/components/button.js`:

```js
brand: () => ({ bg: "brand.500", color: "white", _hover: { bg: "brand.600", transform: "translateY(-1px)" }, _active: { bg: "brand.700" } }),
darkBrand: () => ({ bg: "warmNeutral.900", color: "white", _hover: { bg: "warmNeutral.800" } }),
lightBrand: () => ({ bg: "brand.50", color: "brand.700", border: "1px solid", borderColor: "brand.100" }),
```

Update `FrontEnd/src/theme/additions/card/card.js`:

```js
baseStyle: { p: "24px", bg: "rgba(255,255,255,0.88)", border: "1px solid rgba(184,137,30,0.10)", borderRadius: "28px", boxShadow: "0 18px 45px rgba(76, 58, 31, 0.08)", backdropFilter: "blur(12px)" },
```

- [ ] **Step 6: Run the theme test again**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/theme/mpBrandSystem.test.jsx`
Expected: PASS with 3 tests passing.

- [ ] **Step 7: Commit**

```bash
git add FrontEnd/public/index.html FrontEnd/src/theme FrontEnd/src/components/brand/BrandMark.js FrontEnd/src/components/layout/PageHeader.js FrontEnd/src/components/layout/SectionCard.js FrontEnd/src/components/data-display/StatusBadge.js FrontEnd/src/components/data-display/MetricCard.js FrontEnd/src/components/tables/DataTableShell.js FrontEnd/src/utils/formatters.js FrontEnd/src/__tests__/theme/mpBrandSystem.test.jsx
git commit -m "feat: add MP Group theme and shared UI primitives"
```

### Task 2: Rebuild the Admin/User Shell Around MP Group Branding

**Files:**
- Create: `FrontEnd/src/__tests__/layouts/mpShell.test.jsx`
- Modify: `FrontEnd/src/routes.js`
- Modify: `FrontEnd/src/layouts/admin/index.js`
- Modify: `FrontEnd/src/layouts/user/index.js`
- Modify: `FrontEnd/src/layouts/auth/Default.js`
- Modify: `FrontEnd/src/components/navbar/NavbarAdmin.js`
- Modify: `FrontEnd/src/components/navbar/NavbarLinksAdmin.js`
- Modify: `FrontEnd/src/components/sidebar/Sidebar.js`
- Modify: `FrontEnd/src/components/sidebar/components/Brand.js`
- Modify: `FrontEnd/src/components/sidebar/components/Content.js`
- Modify: `FrontEnd/src/components/sidebar/components/Links.js`
- Modify: `FrontEnd/src/components/sidebar/components/SidebarCard.js`

- [ ] **Step 1: Write the failing shell rebrand tests**

```jsx
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import theme from "../../theme/theme";
import SidebarBrand from "../../components/sidebar/components/Brand";
import HeaderLinks from "../../components/navbar/NavbarLinksAdmin";

test("sidebar renders MP Group branding instead of Horizon logo", () => {
  render(<MemoryRouter><ChakraProvider theme={theme}><SidebarBrand /></ChakraProvider></MemoryRouter>);
  expect(screen.getByText("MP Group")).toBeInTheDocument();
});

test("navbar no longer shows Horizon purchase CTAs", () => {
  render(<MemoryRouter><ChakraProvider theme={theme}><HeaderLinks /></ChakraProvider></MemoryRouter>);
  expect(screen.queryByText(/Buy Horizon UI PRO/i)).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Run the shell test to verify failure**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/layouts/mpShell.test.jsx`
Expected: FAIL because the shell still renders Horizon UI branding.

- [ ] **Step 3: Rebrand route labels and shell title behavior while keeping paths stable**

Update `FrontEnd/src/routes.js`:

```js
export const adminRoutes = [
  { name: "Residence Overview", layout: "/admin", path: "/data-tables" },
  { name: "Administrator Profile", layout: "/admin", path: "/profile" },
  { name: "Apartments", layout: "/admin", path: "/apartment" },
  { name: "Residents", layout: "/admin", path: "/resident" },
  { name: "Bills & Payments", layout: "/admin", path: "/bill" },
];

export const userRoutes = [
  { name: "Resident Profile", layout: "/user", path: "/profile-user" },
  { name: "Resident Overview", layout: "/user", path: "/profile" },
  { name: "Billing & Payment", layout: "/user", path: "/payment" },
];
```

Update `FrontEnd/src/layouts/admin/index.js` and `FrontEnd/src/layouts/user/index.js`:

```jsx
<Navbar onOpen={onOpen} logoText="MP Group Residence Portal" brandText={getActiveRoute(adminRoutes)} secondary={getActiveNavbar(adminRoutes)} message={getActiveNavbarText(adminRoutes)} fixed={fixed} />
```

- [ ] **Step 4: Replace the sidebar and navbar template identity**

Update `FrontEnd/src/components/sidebar/components/Brand.js`:

```jsx
import { Flex } from "@chakra-ui/react";
import BrandMark from "components/brand/BrandMark";
import { HSeparator } from "components/separator/Separator";

export function SidebarBrand() {
  return <Flex align="stretch" direction="column"><BrandMark /><HSeparator mb="20px" /></Flex>;
}
```

Update `FrontEnd/src/components/sidebar/components/Content.js`:

```jsx
<Flex direction="column" height="100%" pt="28px" px="18px">
  <Brand />
  <Stack direction="column" mb="auto" mt="12px"><Box ps="8px" pe="8px"><Links routes={routes} /></Box></Stack>
</Flex>
```

Update `FrontEnd/src/components/sidebar/components/Links.js` active-state treatment:

```jsx
<HStack spacing="18px" px="16px" py="14px" borderRadius="20px" bg={activeRoute(route.path.toLowerCase()) ? "rgba(184,137,30,0.10)" : "transparent"} border="1px solid" borderColor={activeRoute(route.path.toLowerCase()) ? "rgba(184,137,30,0.18)" : "transparent"}>
```

Update `FrontEnd/src/components/navbar/NavbarLinksAdmin.js`:

```jsx
// Remove navImage / Horizon purchase menu / documentation links entirely.
// Keep notification bell, responsive sidebar button, account menu, and optional theme toggle.
<Text ps="20px" pt="16px" pb="10px" w="100%" borderBottom="1px solid" borderColor={borderColor} fontSize="sm" fontWeight="700" color={textColor}>MP Group account</Text>
```

- [ ] **Step 5: Restyle shell surfaces for premium light mode**

Update `FrontEnd/src/components/navbar/NavbarAdmin.js`:

```jsx
let navbarBg = useColorModeValue("rgba(255, 251, 245, 0.78)", "rgba(11,20,55,0.5)");
let navbarShadow = "0 12px 32px rgba(63, 48, 24, 0.10)";
let navbarBorder = "rgba(184,137,30,0.12)";
```

Update `FrontEnd/src/components/sidebar/Sidebar.js`:

```jsx
let sidebarBg = useColorModeValue("rgba(255,255,255,0.88)", "navy.800");
let shadow = useColorModeValue("0 18px 45px rgba(76, 58, 31, 0.08)", "unset");
```

Update `FrontEnd/src/layouts/auth/Default.js` shell background:

```jsx
<Flex bg="linear-gradient(135deg, rgba(247,241,231,1) 0%, rgba(255,252,246,1) 45%, rgba(242,228,194,0.55) 100%)" justify="center" align="stretch" minH="100vh">
```

- [ ] **Step 6: Run the shell tests again**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/layouts/mpShell.test.jsx`
Expected: PASS with MP Group branding visible and Horizon purchase CTA gone.

- [ ] **Step 7: Commit**

```bash
git add FrontEnd/src/routes.js FrontEnd/src/layouts/admin/index.js FrontEnd/src/layouts/user/index.js FrontEnd/src/layouts/auth/Default.js FrontEnd/src/components/navbar/NavbarAdmin.js FrontEnd/src/components/navbar/NavbarLinksAdmin.js FrontEnd/src/components/sidebar/Sidebar.js FrontEnd/src/components/sidebar/components/Brand.js FrontEnd/src/components/sidebar/components/Content.js FrontEnd/src/components/sidebar/components/Links.js FrontEnd/src/components/sidebar/components/SidebarCard.js FrontEnd/src/__tests__/layouts/mpShell.test.jsx
git commit -m "feat: rebrand MP Group app shell"
```

### Task 3: Redesign All Auth Screens With One Branded Scaffold

**Files:**
- Create: `FrontEnd/src/components/auth/AuthPanel.js`
- Create: `FrontEnd/src/__tests__/auth/mpAuthScreens.test.jsx`
- Modify: `FrontEnd/src/views/auth/signIn/index.jsx`
- Modify: `FrontEnd/src/views/auth/signUp/index.jsx`
- Modify: `FrontEnd/src/views/auth/verify/index.jsx`
- Modify: `FrontEnd/src/views/auth/forgotPassword/index.jsx`
- Modify: `FrontEnd/src/views/auth/verifyForgot/index.jsx`

- [ ] **Step 1: Write the failing auth smoke test**

```jsx
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import theme from "../../theme/theme";
import SignIn from "../../views/auth/signIn";

test("sign in screen uses MP Group portal copy", () => {
  render(<MemoryRouter><ChakraProvider theme={theme}><SignIn /></ChakraProvider></MemoryRouter>);
  expect(screen.getByText(/MP Group Residence Portal/i)).toBeInTheDocument();
  expect(screen.queryByText(/mail@simmmple.com/i)).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Run the auth test to verify failure**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/auth/mpAuthScreens.test.jsx`
Expected: FAIL because current auth screens still use Horizon copy and placeholder input content.

- [ ] **Step 3: Create a shared branded auth shell component**

Create `FrontEnd/src/components/auth/AuthPanel.js`:

```jsx
import { Box, Flex, Text } from "@chakra-ui/react";
import BrandMark from "components/brand/BrandMark";

export default function AuthPanel({ eyebrow, title, description, children, aside }) {
  return (
    <Flex minH="100vh" direction={{ base: "column", lg: "row" }}>
      <Flex flex="1" px={{ base: "6", lg: "16" }} py={{ base: "10", lg: "14" }} align="center">
        <Box w="100%" maxW="460px">
          <BrandMark />
          <Text mt="10" textTransform="uppercase" letterSpacing="0.18em" fontSize="xs" color="brand.600">{eyebrow}</Text>
          <Text mt="4" fontFamily="'Fraunces', serif" fontSize={{ base: "4xl", md: "5xl" }} fontWeight="700">{title}</Text>
          <Text mt="4" color="warmNeutral.600">{description}</Text>
          <Box mt="10">{children}</Box>
        </Box>
      </Flex>
      <Flex flex="1" px={{ base: "6", lg: "12" }} py={{ base: "0", lg: "12" }} display={{ base: "none", lg: "flex" }}>{aside}</Flex>
    </Flex>
  );
}
```

- [ ] **Step 4: Rebuild each auth page on top of the new scaffold**

Update `FrontEnd/src/views/auth/signIn/index.jsx`:

```jsx
<AuthPanel eyebrow="Secure access" title="MP Group Residence Portal" description="Sign in to manage apartments, bills, and resident requests in one premium workspace." aside={<Box borderRadius="32px" bg="rgba(255,255,255,0.68)" border="1px solid rgba(184,137,30,0.14)" p="10"><Text fontSize="3xl" fontWeight="700">Premium residence operations</Text><Text mt="4" color="warmNeutral.600">Billing oversight, resident support, and apartment administration stay in one secure portal.</Text></Box>}>
```

Replace old placeholders:

```jsx
placeholder="Enter your username"
placeholder="Enter your password"
```

Update the CTA copy:

```jsx
<Button variant="brand" w="100%" h="52px" fontWeight="600">Access Portal</Button>
```

Apply the same scaffold pattern to signup, verify, forgot-password, and verify-forgot flows using these titles:

```jsx
"Create your MP Group account"
"Confirm your registration"
"Reset your account access"
"Choose a new password"
```

- [ ] **Step 5: Run the auth test again**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/auth/mpAuthScreens.test.jsx`
Expected: PASS with MP Group copy rendered and old placeholder copy removed.

- [ ] **Step 6: Commit**

```bash
git add FrontEnd/src/components/auth/AuthPanel.js FrontEnd/src/views/auth/signIn/index.jsx FrontEnd/src/views/auth/signUp/index.jsx FrontEnd/src/views/auth/verify/index.jsx FrontEnd/src/views/auth/forgotPassword/index.jsx FrontEnd/src/views/auth/verifyForgot/index.jsx FrontEnd/src/__tests__/auth/mpAuthScreens.test.jsx
git commit -m "feat: redesign MP Group auth experience"
```

### Task 4: Replace Placeholder Homepages With Real MP Group Dashboards

**Files:**
- Create: `FrontEnd/src/__tests__/views/mpDashboardPages.test.jsx`
- Modify: `FrontEnd/src/views/admin/homepage/index.jsx`
- Modify: `FrontEnd/src/views/user/homepage/index.jsx`

- [ ] **Step 1: Write the failing dashboard test**

```jsx
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import { MemoryRouter } from "react-router-dom";
import theme from "../../theme/theme";
import AdminHomePage from "../../views/admin/homepage";

test("admin dashboard no longer shows BlueMoon introduction copy", () => {
  render(<MemoryRouter><ChakraProvider theme={theme}><AdminHomePage /></ChakraProvider></MemoryRouter>);
  expect(screen.queryByText(/Gi?i thi?u v? BlueMoon/i)).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Run the dashboard test to verify failure**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/views/mpDashboardPages.test.jsx`
Expected: FAIL because both homepage screens still render BlueMoon placeholder marketing content.

- [ ] **Step 3: Rebuild the admin homepage as an operations overview**

Replace `FrontEnd/src/views/admin/homepage/index.jsx` with a data-backed summary page:

```jsx
const [summary, setSummary] = useState({ bills: [], apartments: [], residents: [] });

useEffect(() => {
  const token = localStorage.getItem("token");
  Promise.all([
    axios.get(`${API_BASE_URL}/api/admin/bills`, { headers: { Authorization: `Bearer ${token}` } }),
    axios.get(`${API_BASE_URL}/api/apartments/list`, { headers: { Authorization: `Bearer ${token}` } }),
    axios.get(`${API_BASE_URL}/api/admin/users`, { headers: { Authorization: `Bearer ${token}` } }),
  ]).then(([bills, apartments, residents]) => {
    setSummary({
      bills: bills.data || [],
      apartments: apartments.data?.data || apartments.data || [],
      residents: residents.data?.data || residents.data || [],
    });
  });
}, []);
```

Render the page with shared primitives:

```jsx
<PageHeader eyebrow="Administrator workspace" title="Residence Overview" description="Track billing pressure, occupancy activity, and resident operations from one command surface." />
<SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap="5" mt="8">
  <MetricCard label="Total bills" value={summary.bills.length} />
  <MetricCard label="Unpaid bills" value={summary.bills.filter((bill) => bill.status === "UNPAID").length} />
  <MetricCard label="Apartments" value={summary.apartments.length} />
  <MetricCard label="Residents" value={summary.residents.length} />
</SimpleGrid>
```

- [ ] **Step 4: Rebuild the user homepage as a resident overview**

Update `FrontEnd/src/views/user/homepage/index.jsx`:

```jsx
const [homeData, setHomeData] = useState({ resident: null, unreadCount: 0 });

useEffect(() => {
  const token = localStorage.getItem("token");
  Promise.all([
    axios.get(`${API_BASE_URL}/api/user/home`, { headers: { Authorization: `Bearer ${token}` } }),
    axios.get(`${API_BASE_URL}/api/notifications/check`, { headers: { Authorization: `Bearer ${token}` } }),
  ]).then(([home, notifications]) => {
    setHomeData({ resident: home.data.resident, unreadCount: notifications.data.unreadCount || 0 });
  });
}, []);
```

Render resident-focused cards:

```jsx
<PageHeader eyebrow="Resident portal" title="Welcome back" description="Review your apartments, billing status, and latest residence notifications." />
<SimpleGrid columns={{ base: 1, md: 3 }} gap="5" mt="8">
  <MetricCard label="Linked apartments" value={homeData.resident?.apartmentNumbers?.length || 0} />
  <MetricCard label="Unread notifications" value={homeData.unreadCount} />
  <MetricCard label="Portal role" value="Resident" />
</SimpleGrid>
```

- [ ] **Step 5: Run the dashboard test again**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/views/mpDashboardPages.test.jsx`
Expected: PASS with BlueMoon copy removed.

- [ ] **Step 6: Commit**

```bash
git add FrontEnd/src/views/admin/homepage/index.jsx FrontEnd/src/views/user/homepage/index.jsx FrontEnd/src/__tests__/views/mpDashboardPages.test.jsx
git commit -m "feat: redesign MP Group dashboard pages"
```

### Task 5: Redesign the Admin Management Pages Around Shared Data Patterns

**Files:**
- Create: `FrontEnd/src/__tests__/views/mpAdminDataPages.test.jsx`
- Modify: `FrontEnd/src/views/admin/bill/index.jsx`
- Modify: `FrontEnd/src/views/admin/bill/BillTable.js`
- Modify: `FrontEnd/src/views/admin/bill/BillModal.js`
- Modify: `FrontEnd/src/views/admin/bill/IconButton.js`
- Modify: `FrontEnd/src/views/admin/bill/ColumnsData.js`
- Modify: `FrontEnd/src/views/admin/apartment/index.jsx`
- Modify: `FrontEnd/src/views/admin/apartment/ApartmentTable.js`
- Modify: `FrontEnd/src/views/admin/apartment/ApartmentModal.js`
- Modify: `FrontEnd/src/views/admin/apartment/ColumnsData.js`
- Modify: `FrontEnd/src/views/admin/user/index.jsx`
- Modify: `FrontEnd/src/views/admin/user/UserTable.js`
- Modify: `FrontEnd/src/views/admin/user/UserModal.js`
- Modify: `FrontEnd/src/views/admin/user/IconButton.js`
- Modify: `FrontEnd/src/views/admin/user/NotifModal.js`
- Modify: `FrontEnd/src/views/admin/user/ColumnsData.js`

- [ ] **Step 1: Write the failing admin data-page test**

```jsx
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "../../theme/theme";
import BillTable from "../../views/admin/bill/BillTable";

test("bill page uses product-specific table title", () => {
  render(<ChakraProvider theme={theme}><BillTable tableData={[]} columnsConfig={[]} refreshData={() => {}} /></ChakraProvider>);
  expect(screen.queryByText("Bill Table")).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Run the admin data-page test to verify failure**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/views/mpAdminDataPages.test.jsx`
Expected: FAIL because legacy titles such as `Bill Table` and template-style toolbars still exist.

- [ ] **Step 3: Upgrade bills, apartments, and residents to use shared page and table primitives**

Update `FrontEnd/src/views/admin/bill/index.jsx`:

```jsx
<Box pt={{ base: "120px", md: "88px", xl: "88px" }}>
  <PageHeader eyebrow="Billing operations" title="Bills & Payments" description="Create, track, verify, and audit residence billing from one premium workflow." />
  <SimpleGrid mt="6" columns={1}><BillTable columnsConfig={columnsBillDataColumns} tableData={tableComplaintData} refreshData={fetchComplaintData} /></SimpleGrid>
</Box>
```

Update `FrontEnd/src/views/admin/bill/BillTable.js` to use `DataTableShell`:

```jsx
<DataTableShell
  header={<PageHeader title="Billing register" description="Monitor invoice status, due dates, and verification actions." />}
  toolbar={<><Button variant="brand" leftIcon={<FiPlus />}>New Bill</Button><Button variant="lightBrand" leftIcon={<FiCheckSquare />}>{isAllSelected ? "Clear Selection" : "Select All"}</Button></>}
  searchValue={searchTerm}
  onSearchChange={(e) => debouncedSetSearchTerm(e.target.value)}
>
```

Update status rendering in bill, apartment, and user tables to use `StatusBadge`:

```jsx
if (accessor === "status") {
  return <StatusBadge value={value} />;
}
```

Update admin copy:

```jsx
"Billing register"
"Apartment inventory"
"Resident directory"
```

- [ ] **Step 4: Redesign create/edit/view modals with premium information hierarchy**

Update shared modal section style in `BillModal.js`, `ApartmentModal.js`, and `UserModal.js`:

```jsx
<ModalContent borderRadius="28px" bg="rgba(255,255,255,0.96)" border="1px solid rgba(184,137,30,0.12)" boxShadow="0 24px 50px rgba(63,48,24,0.12)">
  <ModalHeader fontFamily="'Fraunces', serif" fontSize="2xl">
    {mode === "create" ? "Create new bill" : mode === "edit" ? "Edit bill" : "Bill details"}
  </ModalHeader>
```

Update destructive and confirm actions in icon-button cells:

```jsx
<Button variant="brand" size="sm">Verify</Button>
<IconButton aria-label="Delete bill" variant="ghost" colorScheme="red" icon={<Icon as={MdDelete} w="20px" h="20px" />} />
```

Update column headers for product language:

```js
{ Header: "Apartment", accessor: "apartmentNumber" }
{ Header: "Amount", accessor: "amount" }
{ Header: "Due date", accessor: "dueDate" }
```

- [ ] **Step 5: Run the admin data-page test again**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/views/mpAdminDataPages.test.jsx`
Expected: PASS with the old `Bill Table` title removed.

- [ ] **Step 6: Commit**

```bash
git add FrontEnd/src/views/admin/bill FrontEnd/src/views/admin/apartment FrontEnd/src/views/admin/user FrontEnd/src/__tests__/views/mpAdminDataPages.test.jsx
git commit -m "feat: redesign MP Group admin management pages"
```

### Task 6: Redesign Profile and Payment Experiences, Then Sweep Legacy Branding

**Files:**
- Create: `FrontEnd/src/__tests__/views/mpResidentExperience.test.jsx`
- Modify: `FrontEnd/src/views/admin/profile/index.jsx`
- Modify: `FrontEnd/src/views/admin/profile/components/Banner.js`
- Modify: `FrontEnd/src/views/admin/profile/components/General.js`
- Modify: `FrontEnd/src/views/admin/profile/components/ApartmentList.js`
- Modify: `FrontEnd/src/views/admin/profile/components/ChangePassModal.js`
- Modify: `FrontEnd/src/views/user/profile/index.jsx`
- Modify: `FrontEnd/src/views/user/profile/components/Banner.js`
- Modify: `FrontEnd/src/views/user/profile/components/General.js`
- Modify: `FrontEnd/src/views/user/profile/components/ApartmentList.js`
- Modify: `FrontEnd/src/views/user/profile/components/ChangePassModal.js`
- Modify: `FrontEnd/src/views/user/payment/index.jsx`
- Modify: `FrontEnd/src/views/user/payment/ColumnsTable.js`
- Modify: `FrontEnd/src/views/user/payment/PaymentModal.js`
- Modify: `FrontEnd/src/views/user/payment/columnsData.js`

- [ ] **Step 1: Write the failing resident-experience test**

```jsx
import { render, screen } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "../../theme/theme";
import PaymentModal from "../../views/user/payment/PaymentModal";

test("payment modal is no longer a placeholder-only message", () => {
  render(<ChakraProvider theme={theme}><PaymentModal isOpen onClose={() => {}} bill={{ id: 12, amount: 2400000, status: "UNPAID", paymentReferenceCode: "RF12", qrCodeUrl: "" }} /></ChakraProvider>);
  expect(screen.queryByText(/hãy hoàn thi?n ti?p ch?c nang thanh toán/i)).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Run the resident-experience test to verify failure**

Run: `cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/views/mpResidentExperience.test.jsx`
Expected: FAIL because the current payment modal still renders the placeholder message.

- [ ] **Step 3: Replace fake profile framing with real role-based profile structure**

Update `FrontEnd/src/views/admin/profile/index.jsx` and `FrontEnd/src/views/user/profile/index.jsx`:

```jsx
<PageHeader eyebrow={isAdmin ? "Administrator profile" : "Resident profile"} title={isAdmin ? "Account & residence context" : "Your account & apartments"} description={isAdmin ? "Manage contact details, password security, and residence context." : "Review your information, linked apartments, and current account settings."} />
```

Update `Banner.js` in both profile trees to remove social metrics:

```jsx
<Text fontFamily="'Fraunces', serif" fontSize="3xl" fontWeight="700">{name}</Text>
<Text color="warmNeutral.600">{roleLabel}</Text>
<SimpleGrid mt="6" columns={{ base: 1, md: 3 }} gap="4">
  <MetricCard label="Role" value={roleLabel} />
  <MetricCard label="Apartments" value={apartmentCount} />
  <MetricCard label="Status" value={statusLabel} />
</SimpleGrid>
```

- [ ] **Step 4: Turn user payment into a premium billing workflow without changing payment logic**

Update `FrontEnd/src/views/user/payment/index.jsx`:

```jsx
<PageHeader eyebrow="Resident billing" title="Billing & Payment" description="Review each apartment's bills, due dates, payment references, and QR details from one place." />
```

Update `FrontEnd/src/views/user/payment/ColumnsTable.js`:

```jsx
<DataTableShell header={<PageHeader title="Open bills" description="Select a bill to inspect payment details and QR information." />} searchValue={searchTerm} onSearchChange={(e) => setSearchTerm(e.target.value)}>
```

Pass the full bill object to the modal:

```jsx
onClick={() => {
  setSelectedBill(row);
  onOpen();
}}
```

Update `FrontEnd/src/views/user/payment/PaymentModal.js`:

```jsx
export default function PaymentModal({ isOpen, onClose, bill }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent borderRadius="28px" bg="rgba(255,255,255,0.96)">
        <ModalHeader fontFamily="'Fraunces', serif">Payment details</ModalHeader>
        <ModalBody>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap="6">
            <SectionCard>
              <Text color="warmNeutral.500">Amount</Text>
              <Text fontSize="3xl" fontWeight="700">{formatVnd(bill?.amount)}</Text>
              <StatusBadge value={bill?.status} />
              <Text mt="4">Reference: {bill?.paymentReferenceCode || "Will be generated by backend"}</Text>
            </SectionCard>
            <SectionCard>
              {bill?.qrCodeUrl ? (
                <Image src={bill.qrCodeUrl} alt={`QR for bill ${bill.id}`} borderRadius="20px" />
              ) : (
                <Text color="warmNeutral.600">QR code will appear here once available from the current backend flow.</Text>
              )}
            </SectionCard>
          </SimpleGrid>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
```

- [ ] **Step 5: Run a full branding sweep and verify the final frontend**

Run the legacy-branding scan:

```bash
cd FrontEnd
rg -n "BlueMoon|Horizon UI|Buy Horizon|simmmple|Adela Parkson" src public
```

Expected: no matches in active auth, admin, user, navbar, sidebar, or profile/payment code that ships to users.

Run the resident-experience test:

```bash
cd FrontEnd && npm test -- --watch=false --runInBand --runTestsByPath src/__tests__/views/mpResidentExperience.test.jsx
```

Expected: PASS.

Run the full frontend verification:

```bash
cd FrontEnd && npm test -- --watch=false --runInBand
cd FrontEnd && npm run build
```

Expected:

- all Jest tests pass
- production build succeeds
- no compile-time errors from the redesigned shared components

- [ ] **Step 6: Commit**

```bash
git add FrontEnd/src/views/admin/profile FrontEnd/src/views/user/profile FrontEnd/src/views/user/payment FrontEnd/src/__tests__/views/mpResidentExperience.test.jsx
git commit -m "feat: redesign MP Group resident profile and payment flows"
```

