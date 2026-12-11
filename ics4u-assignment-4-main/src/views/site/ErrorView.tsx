import { Button, Container, Flex, Heading, Text } from "@radix-ui/themes";
import { LuArrowLeft } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

export const ErrorView = () => {
  const navigate = useNavigate();

  return (
    <Container size="4">
      <Flex align="center" direction="column" gap="4" justify="center" minHeight="100vh">
        <Heading size="9">404</Heading>
        <Text color="gray">Page not found</Text>
        <Button onClick={() => navigate(-1)}>
          <Flex align="center" gap="2">
            <LuArrowLeft />
            Back
          </Flex>
        </Button>
      </Flex>
    </Container>
  );
};
