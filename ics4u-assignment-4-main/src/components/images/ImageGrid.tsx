import type { ImageCell } from "@ics4u-assignment-04/types";
import { Box, Flex, Grid, Heading, Text } from "@radix-ui/themes";

type ImageGridProps = {
  images: ImageCell[];
  columns?: string;
  onClick?: (image: ImageCell) => void;
};

export const ImageGrid = ({ images, columns = "5", onClick }: ImageGridProps) => {
  return (
    <Grid columns={columns} gap="5">
      {images.map((image) => (
        <Box
          key={image.id}
          style={{
            backgroundColor: "var(--gray-3)",
            borderRadius: "var(--radius-3)",
            overflow: "hidden",
          }}
        >
          <Flex direction="column" onClick={() => onClick?.(image)} style={{ cursor: onClick ? "pointer" : "default" }}>
            <img
              alt={image.primaryText}
              src={image.imageUrl}
              style={{ display: "block", height: "300px", objectFit: "cover", width: "100%" }}
            />
            {(image.primaryText || image.secondaryText) && (
              <Flex direction="column" p="3">
                {image.primaryText && (
                  <Heading align="center" size="3" wrap="balance">
                    {image.primaryText}
                  </Heading>
                )}
                {image.secondaryText && (
                  <Text align="center" size="3" style={{ color: "var(--accent-9)" }} weight="bold">
                    {image.secondaryText}
                  </Text>
                )}
              </Flex>
            )}
          </Flex>
        </Box>
      ))}
    </Grid>
  );
};
