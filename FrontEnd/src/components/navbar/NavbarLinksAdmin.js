import { useEffect, useState, useCallback } from "react";
import {
  Avatar,
  Flex,
  Icon,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { FaTrash, FaCheckCircle } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";
import { SearchBar } from "components/navbar/searchBar/SearchBar";
import { SidebarResponsive } from "components/sidebar/Sidebar";
import PropTypes from "prop-types";
import { MdNotificationsNone } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";
import routes from "routes";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const normalizeNotifications = (payload) => {
  const unreadNotifications = Array.isArray(payload?.unreadNotifications)
    ? payload.unreadNotifications
    : [];
  const readNotifications = Array.isArray(payload?.readNotifications)
    ? payload.readNotifications
    : [];
  const unreadCount =
    typeof payload?.unreadCount === "number"
      ? payload.unreadCount
      : unreadNotifications.length;

  return {
    unreadNotifications,
    readNotifications,
    unreadCount,
  };
};

export default function HeaderLinks(props) {
  const { secondary } = props;
  const navigate = useNavigate();
  const toast = useToast();

  const navbarIcon = useColorModeValue("warmNeutral.500", "white");
  const menuBg = useColorModeValue("rgba(255, 252, 246, 0.92)", "navy.800");
  const textColor = useColorModeValue("warmNeutral.900", "white");
  const textColorBrand = useColorModeValue("brand.700", "brand.400");
  const borderColor = useColorModeValue(
    "rgba(184,137,30,0.12)",
    "rgba(135, 140, 189, 0.3)"
  );
  const surfaceBg = useColorModeValue("brand.50", "navy.900");
  const shadow = useColorModeValue(
    "0 12px 30px rgba(88, 68, 34, 0.10)",
    "14px 17px 40px 4px rgba(112, 144, 176, 0.06)"
  );

  const [notifications, setNotifications] = useState(
    normalizeNotifications()
  );
  const [deletingIds, setDeletingIds] = useState({});
  const [markAllStatus, setMarkAllStatus] = useState("idle");

  const fetchNotifications = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await fetch(`${API_BASE_URL}/api/notifications/check`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setNotifications(normalizeNotifications(data));
    } catch (error) {
      console.error("Error fetching notifications:", error);
      setNotifications(normalizeNotifications());
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 180000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const handleMarkAllRead = async () => {
    setMarkAllStatus("processing");
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      await fetch(`${API_BASE_URL}/api/notifications/mark-as-read`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setNotifications((prev) =>
        normalizeNotifications({
          unreadNotifications: [],
          readNotifications: [...prev.unreadNotifications, ...prev.readNotifications],
          unreadCount: 0,
        })
      );

      setMarkAllStatus("success");
      toast({
        title: "Notifications marked as read",
        status: "success",
        duration: 2000,
        isClosable: true,
      });

      setTimeout(() => {
        setMarkAllStatus("idle");
      }, 2000);
    } catch (error) {
      console.error("Error marking notifications as read:", error);
      setMarkAllStatus("idle");
      toast({
        title: "Error marking notifications as read",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  const handleDeleteNotification = async (id, event) => {
    event.stopPropagation();
    setDeletingIds((prev) => ({ ...prev, [id]: "deleting" }));

    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await fetch(
        `${API_BASE_URL}/api/notifications/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to delete notification");

      setDeletingIds((prev) => ({ ...prev, [id]: "success" }));
      setTimeout(() => {
        setNotifications((prev) =>
          normalizeNotifications({
            unreadNotifications: prev.unreadNotifications.filter((n) => n.id !== id),
            readNotifications: prev.readNotifications.filter((n) => n.id !== id),
            unreadCount: prev.unreadNotifications.some((n) => n.id === id)
              ? Math.max(prev.unreadCount - 1, 0)
              : prev.unreadCount,
          })
        );
        setDeletingIds((prev) => {
          const nextState = { ...prev };
          delete nextState[id];
          return nextState;
        });
      }, 1000);
    } catch (error) {
      console.error("Error deleting notification:", error);
      setDeletingIds((prev) => {
        const nextState = { ...prev };
        delete nextState[id];
        return nextState;
      });
    }
  };

  const handleNotificationClick = async (notification, event) => {
    event.stopPropagation();

    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      await fetch(`${API_BASE_URL}/api/notifications/mark-as-read/${notification.id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setNotifications((prev) => {
        const item = prev.unreadNotifications.find((n) => n.id === notification.id);
        if (!item) return prev;
        return normalizeNotifications({
          unreadNotifications: prev.unreadNotifications.filter(
            (n) => n.id !== notification.id
          ),
          readNotifications: [...prev.readNotifications, { ...item, read: true }],
          unreadCount: Math.max(prev.unreadCount - 1, 0),
        });
      });

      if (notification.linkAPI) {
        navigate(notification.linkAPI);
      }
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const handleLogout = async () => {
    toast({
      title: "Signed out",
      description: "Redirecting to the residence portal entry.",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
    setTimeout(() => {
      localStorage.clear();
      navigate("/auth/sign-in");
    }, 800);
  };

  return (
    <Flex
      w={{ sm: "100%", md: "auto" }}
      alignItems="center"
      flexDirection="row"
      bg={menuBg}
      border="1px solid"
      borderColor="rgba(184,137,30,0.10)"
      flexWrap={secondary ? { base: "wrap", md: "nowrap" } : "unset"}
      p="10px"
      borderRadius="24px"
      boxShadow={shadow}
    >
      <SearchBar
        mb={secondary ? { base: "10px", md: "unset" } : "unset"}
        me="10px"
        borderRadius="20px"
      />
      <SidebarResponsive routes={routes} />

      <Menu>
        <MenuButton p="0px" position="relative">
          <Icon
            mt="6px"
            as={MdNotificationsNone}
            color={navbarIcon}
            w="18px"
            h="18px"
            me="10px"
          />
          {notifications.unreadCount > 0 && (
            <Flex
              position="absolute"
              top="-2px"
              right="5px"
              bg="brand.500"
              borderRadius="full"
              w="16px"
              h="16px"
              align="center"
              justify="center"
            >
              <Text fontSize="xs" color="white">
                {notifications.unreadCount}
              </Text>
            </Flex>
          )}
        </MenuButton>
        <MenuList
          boxShadow={shadow}
          p="20px"
          borderRadius="24px"
          bg={menuBg}
          border="1px solid"
          borderColor="rgba(184,137,30,0.10)"
          mt="22px"
          me={{ base: "30px", md: "unset" }}
          minW={{ base: "unset", md: "400px", xl: "450px" }}
          maxW={{ base: "360px", md: "unset" }}
        >
          <Flex w="100%" mb="20px" justify="space-between" align="center">
            <Text fontSize="md" fontWeight="600" color={textColor}>
              Residence notifications
            </Text>
            {notifications.unreadCount > 0 && (
              <Flex align="center" onClick={handleMarkAllRead} cursor="pointer">
                <Text fontSize="sm" fontWeight="500" color={textColorBrand} mr="8px">
                  Mark all read
                </Text>
                <Icon
                  as={
                    markAllStatus === "processing"
                      ? CgSpinner
                      : markAllStatus === "success"
                      ? FaCheckCircle
                      : undefined
                  }
                  color={markAllStatus === "success" ? "green.500" : "gray.500"}
                  w="16px"
                  h="16px"
                  animation={
                    markAllStatus === "processing"
                      ? "spin 1s linear infinite"
                      : undefined
                  }
                />
              </Flex>
            )}
          </Flex>
          <Flex flexDirection="column" maxH="300px" overflowY="auto">
            {notifications.unreadNotifications.length === 0 &&
            notifications.readNotifications.length === 0 ? (
              <Text fontSize="sm" color="warmNeutral.500">
                No notifications
              </Text>
            ) : null}

            {[...notifications.unreadNotifications, ...notifications.readNotifications].map(
              (notification) => {
                const isUnread = notifications.unreadNotifications.some(
                  (item) => item.id === notification.id
                );
                return (
                  <MenuItem
                    key={notification.id}
                    _hover={{ bg: "warmNeutral.50" }}
                    _focus={{ bg: "warmNeutral.50" }}
                    px="14px"
                    py="10px"
                    borderRadius="14px"
                    mb="5px"
                    bg={isUnread ? surfaceBg : "transparent"}
                    position="relative"
                    onClick={(event) => handleNotificationClick(notification, event)}
                  >
                    <Flex direction="column" pe="24px">
                      <Text
                        fontSize="sm"
                        fontWeight={isUnread ? "600" : "500"}
                        color={textColor}
                      >
                        {notification.message}
                      </Text>
                      <Text fontSize="xs" color="warmNeutral.500">
                        {new Date(notification.createdAt).toLocaleString()}
                      </Text>
                    </Flex>
                    <Icon
                      as={
                        deletingIds[notification.id] === "deleting"
                          ? CgSpinner
                          : deletingIds[notification.id] === "success"
                          ? FaCheckCircle
                          : FaTrash
                      }
                      color={
                        deletingIds[notification.id] === "success"
                          ? "green.500"
                          : "warmNeutral.500"
                      }
                      w="16px"
                      h="16px"
                      position="absolute"
                      right="14px"
                      top="50%"
                      transform="translateY(-50%)"
                      cursor="pointer"
                      onClick={(event) =>
                        handleDeleteNotification(notification.id, event)
                      }
                      animation={
                        deletingIds[notification.id] === "deleting"
                          ? "spin 1s linear infinite"
                          : undefined
                      }
                    />
                  </MenuItem>
                );
              }
            )}
          </Flex>
        </MenuList>
      </Menu>

      <Menu>
        <MenuButton p="0px">
          <Avatar
            _hover={{ cursor: "pointer" }}
            color="white"
            name="MP Group account"
            bg="brand.500"
            size="sm"
            w="40px"
            h="40px"
          />
        </MenuButton>
        <MenuList
          boxShadow={shadow}
          p="0px"
          mt="10px"
          borderRadius="20px"
          bg={menuBg}
          border="1px solid"
          borderColor={borderColor}
        >
          <Flex w="100%" mb="0px">
            <Text
              ps="20px"
              pt="16px"
              pb="10px"
              w="100%"
              borderBottom="1px solid"
              borderColor={borderColor}
              fontSize="sm"
              fontWeight="700"
              color={textColor}
            >
              MP Group account
            </Text>
          </Flex>
          <Flex flexDirection="column" p="10px">
            <MenuItem _hover={{ bg: "none" }} _focus={{ bg: "none" }} borderRadius="8px" px="14px">
              <Text fontSize="sm">Profile settings</Text>
            </MenuItem>
            <MenuItem
              _hover={{ bg: "none" }}
              _focus={{ bg: "none" }}
              color="red.400"
              borderRadius="8px"
              px="14px"
              onClick={handleLogout}
            >
              <Text fontSize="sm">Log out</Text>
            </MenuItem>
          </Flex>
        </MenuList>
      </Menu>
    </Flex>
  );
}

HeaderLinks.propTypes = {
  variant: PropTypes.string,
  fixed: PropTypes.bool,
  secondary: PropTypes.bool,
  onOpen: PropTypes.func,
};

const styles = `
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

if (!document.getElementById("mp-navbar-spinner-styles")) {
  const styleSheet = document.createElement("style");
  styleSheet.id = "mp-navbar-spinner-styles";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
