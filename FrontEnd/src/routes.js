import React from "react";
import { Icon } from "@chakra-ui/react";
import {
  MdLock,
  MdHome,
  MdPayment,
  MdReceiptLong,
  MdPeople,
  MdLocationCity,
  MdOutlineApartment,
  MdBadge,
} from "react-icons/md";

import Profile from "views/admin/profile";
import UserProfile from "views/user/profile";
import Bill from "views/admin/bill";
import UserPay from "views/user/payment";
import SignInCentered from "views/auth/signIn";
import SignUpCentered from "views/auth/signUp";
import VerifySignUpCentered from "views/auth/verify";
import ForgotSignUpCentered from "views/auth/forgotPassword";
import VerifyForgotSignUpCentered from "views/auth/verifyForgot";
import AdminApartment from "views/admin/apartment";
import UserTable from "views/admin/user";
import UserHomePage from "views/user/homepage";
import AdminHomePage from "views/admin/homepage";

export const adminRoutes = [
  {
    name: "Residence Overview",
    layout: "/admin",
    path: "/data-tables",
    icon: (
      <Icon as={MdLocationCity} width="20px" height="20px" color="inherit" />
    ),
    component: <AdminHomePage />,
    secondary: true,
  },
  {
    name: "Administrator Profile",
    layout: "/admin",
    path: "/profile",
    icon: <Icon as={MdBadge} width="20px" height="20px" color="inherit" />,
    component: <Profile />,
  },
  {
    name: "Apartments",
    layout: "/admin",
    path: "/apartment",
    icon: (
      <Icon as={MdOutlineApartment} width="20px" height="20px" color="inherit" />
    ),
    component: <AdminApartment />,
  },
  {
    name: "Residents",
    layout: "/admin",
    path: "/resident",
    icon: <Icon as={MdPeople} width="20px" height="20px" color="inherit" />,
    component: <UserTable />,
  },
  {
    name: "Bills & Payments",
    layout: "/admin",
    path: "/bill",
    icon: (
      <Icon as={MdReceiptLong} width="20px" height="20px" color="inherit" />
    ),
    component: <Bill />,
  },
];

export const userRoutes = [
  {
    name: "Resident Profile",
    layout: "/user",
    path: "/profile-user",
    icon: <Icon as={MdBadge} width="20px" height="20px" color="inherit" />,
    component: <UserProfile />,
  },
  {
    name: "Resident Overview",
    layout: "/user",
    path: "/profile",
    icon: <Icon as={MdHome} width="20px" height="20px" color="inherit" />,
    component: <UserHomePage />,
  },
  {
    name: "Billing & Payment",
    layout: "/user",
    path: "/payment",
    icon: <Icon as={MdPayment} width="20px" height="20px" color="inherit" />,
    component: <UserPay />,
  },
];

export const authRoutes = [
  {
    name: "Sign In",
    layout: "/auth",
    path: "/sign-in",
    icon: <Icon as={MdLock} width="20px" height="20px" color="inherit" />,
    component: <SignInCentered />,
  },
  {
    layout: "/auth",
    path: "/sign-up",
    component: <SignUpCentered />,
  },
  {
    layout: "/auth",
    path: "/verify",
    component: <VerifySignUpCentered />,
  },
  {
    layout: "/auth",
    path: "/forgot-password",
    component: <ForgotSignUpCentered />,
  },
  {
    layout: "/auth",
    path: "/verify-forgot-password",
    component: <VerifyForgotSignUpCentered />,
  },
];

const routes = [...adminRoutes, ...userRoutes, ...authRoutes];

export default routes;
