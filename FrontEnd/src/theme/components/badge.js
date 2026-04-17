import { mode } from "@chakra-ui/theme-tools";

export const badgeStyles = {
  components: {
    Badge: {
      baseStyle: {
        borderRadius: "999px",
        lineHeight: "100%",
        px: "12px",
        py: "7px",
        textTransform: "none",
        fontWeight: "600",
        letterSpacing: "0.01em",
      },
      variants: {
        outline: {
          borderRadius: "999px",
        },
        brand: (props) => ({
          bg: mode("brand.500", "brand.400")(props),
          color: "white",
          _hover: {
            bg: mode("brand.600", "brand.500")(props),
          },
        }),
        subtle: (props) => ({
          bg: mode("brand.50", "whiteAlpha.100")(props),
          color: mode("brand.700", "white")(props),
          border: "1px solid",
          borderColor: mode("brand.100", "whiteAlpha.200")(props),
        }),
      },
    },
  },
};
