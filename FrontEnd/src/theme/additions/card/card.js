import { mode } from "@chakra-ui/theme-tools";

const Card = {
  baseStyle: (props) => ({
    p: "24px",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    position: "relative",
    borderRadius: "28px",
    minWidth: "0px",
    wordWrap: "break-word",
    bg: mode("rgba(255, 255, 255, 0.88)", "navy.800")(props),
    border: "1px solid",
    borderColor: mode("rgba(184, 137, 30, 0.10)", "whiteAlpha.100")(props),
    boxShadow: mode(
      "0 18px 45px rgba(76, 58, 31, 0.08)",
      "unset"
    )(props),
    backdropFilter: "blur(12px)",
    backgroundClip: "border-box",
  }),
};

export const CardComponent = {
  components: {
    Card,
  },
};
