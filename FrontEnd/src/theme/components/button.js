import { mode } from "@chakra-ui/theme-tools";

export const buttonStyles = {
  components: {
    Button: {
      baseStyle: {
        borderRadius: "18px",
        boxShadow: "0 12px 30px rgba(88, 68, 34, 0.08)",
        transition: "all 0.25s ease",
        boxSizing: "border-box",
        fontWeight: "600",
        _focus: {
          boxShadow: "none",
        },
        _active: {
          boxShadow: "none",
        },
      },
      variants: {
        outline: {
          borderRadius: "18px",
        },
        brand: (props) => ({
          bg: mode("brand.500", "brand.400")(props),
          color: "white",
          _hover: {
            bg: mode("brand.600", "brand.500")(props),
            transform: "translateY(-1px)",
          },
          _focus: {
            bg: mode("brand.500", "brand.400")(props),
          },
          _active: {
            bg: mode("brand.700", "brand.600")(props),
          },
        }),
        darkBrand: (props) => ({
          bg: mode("warmNeutral.900", "warmNeutral.800")(props),
          color: "white",
          _hover: {
            bg: mode("warmNeutral.800", "warmNeutral.700")(props),
          },
          _focus: {
            bg: mode("warmNeutral.900", "warmNeutral.800")(props),
          },
          _active: {
            bg: mode("warmNeutral.800", "warmNeutral.700")(props),
          },
        }),
        lightBrand: (props) => ({
          bg: mode("brand.50", "whiteAlpha.100")(props),
          color: mode("brand.700", "white")(props),
          border: "1px solid",
          borderColor: mode("brand.100", "whiteAlpha.200")(props),
          _hover: {
            bg: mode("brand.100", "whiteAlpha.200")(props),
          },
          _focus: {
            bg: mode("brand.50", "whiteAlpha.100")(props),
          },
          _active: {
            bg: mode("brand.100", "whiteAlpha.200")(props),
          },
        }),
        light: (props) => ({
          bg: mode("whiteAlpha.900", "whiteAlpha.100")(props),
          color: mode("warmNeutral.900", "white")(props),
          border: "1px solid",
          borderColor: mode("rgba(184, 137, 30, 0.12)", "whiteAlpha.200")(props),
          _hover: {
            bg: mode("warmNeutral.50", "whiteAlpha.200")(props),
          },
        }),
        action: (props) => ({
          fontWeight: "500",
          borderRadius: "999px",
          bg: mode("brand.50", "brand.400")(props),
          color: mode("brand.700", "white")(props),
          _hover: {
            bg: mode("brand.100", "brand.500")(props),
          },
        }),
        setup: (props) => ({
          fontWeight: "500",
          borderRadius: "999px",
          bg: "transparent",
          border: "1px solid",
          borderColor: mode("secondaryGray.400", "whiteAlpha.200")(props),
          color: mode("secondaryGray.900", "white")(props),
          _hover: {
            bg: mode("warmNeutral.50", "whiteAlpha.100")(props),
          },
        }),
      },
    },
  },
};
