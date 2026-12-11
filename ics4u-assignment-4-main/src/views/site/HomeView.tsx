import { Container, Flex, Heading } from "@radix-ui/themes";

export const HomeView = () => {
  return (
    <Container size="4">
      <Flex align="center" direction="column" height="100vh">
        <Flex direction="column" flexGrow="1" justify="center">
          <Heading align="center" size="9">
            Assignment 4
          </Heading>
        </Flex>
      </Flex>
    </Container>
  );
};
