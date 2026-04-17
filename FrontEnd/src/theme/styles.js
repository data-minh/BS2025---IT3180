import { mode } from "@chakra-ui/theme-tools";

const brand = {
  50: "#FFF8E8",
  100: "#F6E7BE",
  200: "#E9CA7A",
  300: "#D9AE43",
  400: "#C99624",
  500: "#B8891E",
  600: "#8F6A14",
  700: "#694C0C",
  800: "#453007",
  900: "#241803",
};

const warmNeutral = {
  50: "#FCFAF6",
  100: "#F7F1E7",
  200: "#EDE2D1",
  300: "#DCCBB2",
  400: "#BFA98B",
  500: "#9A866F",
  600: "#766655",
  700: "#55483C",
  800: "#372F28",
  900: "#1D1916",
};

export const globalStyles = {
  colors: {
    brand,
    brandScheme: brand,
    brandTabs: brand,
    warmNeutral,
    secondaryGray: {
      100: "#E9E0D3",
      200: "#E3D6C3",
      300: "#F6F0E7",
      400: "#D7C7B0",
      500: "#AD9A84",
      600: "#8E7B65",
      700: "#6B5D4D",
      800: "#4E4236",
      900: "#241F1A",
    },
    red: {
      100: "#FDEAE7",
      500: "#D65D47",
      600: "#B6412F",
    },
    blue: {
      50: "#EEF5FB",
      500: "#3C6FA3",
    },
    orange: {
      100: "#FCEEDB",
      500: "#CB8D2D",
    },
    green: {
      100: "#E8F4EC",
      500: "#2F7A52",
    },
    navy: {
      50: "#ECE7DE",
      100: "#D8CCBD",
      200: "#C0AF95",
      300: "#A28E74",
      400: "#7E6C56",
      500: "#635341",
      600: "#4E4133",
      700: "#3A3027",
      800: "#2B241E",
      900: "#1D1916",
    },
    gray: {
      100: "#FCFAF6",
    },
  },
  styles: {
    global: {
      body: {
        overflowX: "hidden",
        bg: (props) => mode("#F7F1E7", "navy.900")(props),
        color: (props) => mode("warmNeutral.800", "white")(props),
        fontFamily: "'Be Vietnam Pro', sans-serif",
        letterSpacing: "-0.01em",
      },
      html: {
        fontFamily: "'Be Vietnam Pro', sans-serif",
        bg: (props) => mode("#F7F1E7", "navy.900")(props),
      },
      h1: {
        fontFamily: "'Fraunces', serif",
      },
      h2: {
        fontFamily: "'Fraunces', serif",
      },
      h3: {
        fontFamily: "'Fraunces', serif",
      },
    },
  },
};
