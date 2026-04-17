import { mode } from "@chakra-ui/theme-tools";

const sharedField = (props) => ({
  bg: mode("rgba(255, 255, 255, 0.78)", "navy.800")(props),
  border: "1px solid",
  color: mode("warmNeutral.900", "white")(props),
  borderColor: mode("rgba(184, 137, 30, 0.14)", "whiteAlpha.100")(props),
  borderRadius: "18px",
  fontSize: "sm",
  _placeholder: { color: mode("warmNeutral.500", "secondaryGray.600")(props) },
  _hover: {
    borderColor: mode("rgba(184, 137, 30, 0.24)", "whiteAlpha.200")(props),
  },
  _focusVisible: {
    borderColor: mode("brand.400", "brand.300")(props),
    boxShadow: "0 0 0 1px rgba(184, 137, 30, 0.24)",
  },
});

export const inputStyles = {
  components: {
    Input: {
      baseStyle: {
        field: {
          fontWeight: 400,
          borderRadius: "18px",
        },
      },
      variants: {
        main: (props) => ({
          field: {
            ...sharedField(props),
            p: "20px",
          },
        }),
        auth: (props) => ({
          field: {
            ...sharedField(props),
            bg: mode("rgba(255, 252, 246, 0.92)", "transparent")(props),
            fontWeight: "500",
          },
        }),
        authSecondary: (props) => ({
          field: {
            ...sharedField(props),
            bg: "transparent",
          },
        }),
        search: (props) => ({
          field: {
            ...sharedField(props),
            py: "11px",
          },
        }),
      },
    },
    NumberInput: {
      baseStyle: {
        field: {
          fontWeight: 400,
          borderRadius: "18px",
        },
      },
      variants: {
        main: (props) => ({
          field: sharedField(props),
        }),
        auth: (props) => ({
          field: sharedField(props),
        }),
        authSecondary: (props) => ({
          field: {
            ...sharedField(props),
            bg: "transparent",
          },
        }),
        search: (props) => ({
          field: {
            ...sharedField(props),
            py: "11px",
          },
        }),
      },
    },
    Select: {
      baseStyle: {
        field: {
          fontWeight: 400,
          borderRadius: "18px",
        },
      },
      variants: {
        main: (props) => ({
          field: sharedField(props),
          icon: {
            color: mode("warmNeutral.500", "secondaryGray.600")(props),
          },
        }),
        mini: (props) => ({
          field: {
            ...sharedField(props),
            border: "0",
            fontSize: "0px",
            p: "10px",
            width: "auto",
          },
          icon: {
            color: mode("warmNeutral.500", "secondaryGray.600")(props),
          },
        }),
        subtle: (props) => ({
          field: {
            bg: "transparent",
            border: "0px solid",
            color: mode("warmNeutral.600", "secondaryGray.600")(props),
            width: "max-content",
            _placeholder: { color: mode("warmNeutral.500", "secondaryGray.600")(props) },
          },
          icon: {
            color: mode("warmNeutral.500", "secondaryGray.600")(props),
          },
        }),
        transparent: (props) => ({
          field: {
            bg: "transparent",
            border: "0px solid",
            width: "min-content",
            color: mode("warmNeutral.600", "secondaryGray.600")(props),
            padding: "0px 20px 0px 8px",
            fontWeight: "700",
            fontSize: "14px",
            _placeholder: { color: mode("warmNeutral.500", "secondaryGray.600")(props) },
          },
          icon: {
            transform: "none !important",
            position: "unset !important",
            width: "unset",
            color: mode("warmNeutral.500", "secondaryGray.600")(props),
            right: "0px",
          },
        }),
        auth: (props) => ({
          field: sharedField(props),
        }),
        authSecondary: (props) => ({
          field: {
            ...sharedField(props),
            bg: "transparent",
          },
        }),
        search: (props) => ({
          field: {
            ...sharedField(props),
            py: "11px",
          },
        }),
      },
    },
  },
};
