

"use client";

import { Dropdown, MenuProps, Avatar } from "antd";
import Image from "next/image";
import {
  MenuOutlined,
  SearchOutlined,
  BellOutlined,
  ShoppingCartOutlined,
  GlobalOutlined,
  AppstoreOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { ThemeToggle } from "../ui/ThemeToggle";

const items: MenuProps["items"] = [
  {
    key: "profile",
    label: "Profile",
  },
  {
    key: "settings",
    label: "Settings",
  },
  {
    type: "divider",
  },
  {
    key: "logout",
    label: "Logout",
    danger: true,
  },
];

export function Header() {
  return (
    <header
      className="flex items-center justify-between px-6 h-16 
    bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800"
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        {/* Menu Icon */}
        <MenuOutlined className="text-lg cursor-pointer text-gray-600 dark:text-white" />

        {/* Search */}
        <SearchOutlined className="text-lg cursor-pointer text-gray-600 dark:text-white" />
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">
        <BellOutlined className="text-lg cursor-pointer text-gray-600 dark:text-white" />

        <ShoppingCartOutlined className="text-lg cursor-pointer text-gray-600 dark:text-white" />

        <GlobalOutlined className="text-lg cursor-pointer text-gray-600 dark:text-white" />

        <AppstoreOutlined className="text-lg cursor-pointer text-gray-600 dark:text-white" />

        <ThemeToggle />

        <Dropdown menu={{ items }} placement="bottomRight" trigger={["click"]}>
          <Avatar
            size={34}
            src="/user.jpg"
            className="cursor-pointer border border-gray-200 dark:border-gray-600"
          />
        </Dropdown>
      </div>
    </header>
  );
}
