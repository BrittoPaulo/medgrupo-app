import React from "react";
import { Badge as GBadge, BadgeText } from "@gluestack-ui/themed";

type BadgeVariant = "solid" | "outline";
type BadgeColor = "blue" | "green" | "red" | "orange" | "gray";

const BG: Record<BadgeColor, string> = {
  blue: "$blue100",
  green: "$green100",
  red: "$red100",
  orange: "$orange100",
  gray: "$trueGray100",
};

const TEXT: Record<BadgeColor, string> = {
  blue: "$blue700",
  green: "$green700",
  red: "$red700",
  orange: "$orange700",
  gray: "$trueGray600",
};

interface BadgeProps {
  label: string;
  color?: BadgeColor;
  variant?: BadgeVariant;
}

export function AppBadge({ label, color = "blue", variant = "solid" }: BadgeProps) {
  return (
    <GBadge
      bg={variant === "solid" ? BG[color] : "transparent"}
      borderRadius="$full"
      borderWidth={variant === "outline" ? "$1" : "$0"}
      borderColor={TEXT[color]}
      px="$3"
      py="$1"
    >
      <BadgeText color={TEXT[color]} fontSize="$xs" fontWeight="$semibold">
        {label}
      </BadgeText>
    </GBadge>
  );
}
