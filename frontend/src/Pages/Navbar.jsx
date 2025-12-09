import React, { useState } from "react";
import {
  Flex,
  Text,
  Box,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../Redux/UserReducer/action";

const Navbar = () => {
  const userStore = useSelector((store) => store.UserReducer);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <Flex
      justify="space-between"
      align="center"
      px="30px"
      py="15px"
      bg="white"
      w="100%"
      boxShadow="sm"
      position="fixed"
      top="0"
      zIndex="1000"
    >
      {/* Logo */}
      <Link to="/">
        <Text fontSize="24px" fontWeight="bold" color="blue.600">
          SRM
        </Text>
      </Link>

      {/* Search Bar */}
      <Box w="40%">
        <input
          placeholder="What do you want to learn?"
          style={{
            width: "100%",
            height: "45px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            padding: "10px",
          }}
        />
      </Box>

      {/* Teach On SRM */}
      {userStore?.role !== "teacher" ? (
        <Link to="/Teachme">
          <Text
            mr="20px"
            cursor="pointer"
            fontWeight="bold"
            fontSize="18px"
          >
            Teach On SRM
          </Text>
        </Link>
      ) : (
        <Link to="/TeacherDashboard">
          <Text
            mr="20px"
            cursor="pointer"
            fontWeight="bold"
            fontSize="18px"
            color="green.600"
          >
            Teacher Dashboard
          </Text>
        </Link>
      )}

      {/* Profile Menu */}
      <Menu>
        <MenuButton
          as={Button}
          bg="blue.600"
          color="white"
          _hover={{ bg: "blue.700" }}
          borderRadius="10px"
        >
          {userStore?.name || "Profile"}
        </MenuButton>

        <MenuList>
          <MenuItem onClick={() => navigate("/profile")}>My Profile</MenuItem>

          {userStore?.role === "teacher" && (
            <MenuItem onClick={() => navigate("/TeacherDashboard")}>
              Teacher Dashboard
            </MenuItem>
          )}

          {userStore?.role === "admin" && (
            <MenuItem onClick={() => navigate("/admin/dashboard")}>
              Admin Dashboard
            </MenuItem>
          )}

          <MenuItem onClick={handleLogout} color="red">
            Logout
          </MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  );
};

export default Navbar;
