import { Box, Container, Flex } from "@radix-ui/themes";
import { Outlet } from "react-router-dom";

export const MainLayout = () => {
  return (
    <Container size="4">
      <Flex direction="column" minHeight="100vh">
        <Box asChild flexGrow="1">
          <main>
            <Outlet />
          </main>
        </Box>
      </Flex>
    </Container>
  );
};
