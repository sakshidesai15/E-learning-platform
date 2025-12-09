import React from "react";
import { Box, Flex, Grid, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import TeacherNavTop from "./TeacherNavTop";

const TeacherDashboard = () => {
  // Dummy data for UI view only
  const courses = [
    { id: 1, title: "Course A", enrolledUsers: 20 },
    { id: 2, title: "Course B", enrolledUsers: 15 },
    { id: 3, title: "Course C", enrolledUsers: 30 },
  ];

  return (
    <Box>
      <Grid className="Nav" h={"99vh"} w="94%" gap={10}>
        <Box mt="80px">
          <TeacherNavTop />

          <Box p={5}>
            <Grid
              templateColumns={{
                xl: "repeat(3, 1fr)",
                lg: "repeat(3, 1fr)",
                md: "repeat(2, 1fr)",
                base: "repeat(1, 1fr)",
              }}
              gap={10}
            >
              {courses.map((course) => (
                <Link key={course.id} to="/Teacher/courses">
                  <Box
                    border="2px solid gray"
                    borderRadius={10}
                    p={5}
                    cursor="pointer"
                    _hover={{
                      bg: "gray.100",
                      transform: "scale(1.03)",
                      boxShadow: "lg",
                    }}
                    transition="0.2s"
                  >
                    <Text fontWeight="bold">{course.title}</Text>

                    <Flex mt={3} justify="space-between">
                      <Text>Enrolled Users: {course.enrolledUsers}</Text>
                    </Flex>
                  </Box>
                </Link>
              ))}
            </Grid>
          </Box>
        </Box>
      </Grid>
    </Box>
  );
};

export default TeacherDashboard;
