import { Container, Flex, Heading, Spinner, Text } from "@radix-ui/themes";

export const Loading = () => {
  return (
    <Container size="4">
      <Flex align="center" direction="column" height="100vh">
        <Flex direction="column" flexGrow="1" gap="3" justify="center">
          <Flex justify="center" width="100%">
            <Spinner size="3" style={{ color: "var(--accent-9)" }} />
          </Flex>
          <Heading size="7">Loading Content</Heading>
          <Text size="2" style={{ color: "var(--accent-9)" }}>
            Fetching the latest data for you...
          </Text>
        </Flex>
      </Flex>
    </Container>
  );
};
