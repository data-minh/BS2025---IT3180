import { Badge } from "@chakra-ui/react";
import { formatEnumLabel } from "utils/formatters";

const STATUS_MAP = {
  PAID: { label: "Paid", bg: "#E5F5EC", color: "#1E6B43" },
  UNPAID: { label: "Unpaid", bg: "#FBE7E4", color: "#9A3412" },
  OVERDUE: { label: "Overdue", bg: "#FDE7D7", color: "#B45309" },
  PENDING: { label: "Pending", bg: "#F7EFD2", color: "#8A6A11" },
  ACTIVE: { label: "Active", bg: "#EAF4EC", color: "#2E6D4D" },
  INACTIVE: { label: "Inactive", bg: "#EFE7DB", color: "#5C5148" },
};

export default function StatusBadge({ value }) {
  const config = STATUS_MAP[value] || {
    label: formatEnumLabel(value) || "--",
    bg: "#EFE7DB",
    color: "#433D37",
  };

  return (
    <Badge
      px="10px"
      py="6px"
      borderRadius="999px"
      bg={config.bg}
      color={config.color}
      textTransform="none"
    >
      {config.label}
    </Badge>
  );
}
