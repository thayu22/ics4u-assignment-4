import { Box, Button, Flex, Heading, Section, Text } from "@radix-ui/themes";
import { useNavigate } from "react-router-dom";

export const HomeView = () => {
  const navigate = useNavigate();

  return (
    <Box className="min-h-screen bg-gray-9 text-white">
      <Flex direction="column" minHeight="100vh">
        <Flex align="center" flexGrow="1" justify="center" px="4">
          <Section className="text-center">
            <Flex align="center" direction="column" gap="5">
              <Heading size="9" trim="both" weight="bold">
                TMDB Explorer
              </Heading>
              <Button onClick={() => navigate("/movie/category")} size="3">
                Enter
              </Button>
            </Flex>
          </Section>
        </Flex>
      </Flex>
    </Box>
  );
};