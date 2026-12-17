
import { MovieTabs } from "@ics4u-assignment-04/components"
import { TRENDING_MOVIE, TRENDING_TV } from "@ics4u-assignment-04/constants"
import { Box, Container, Tabs } from "@radix-ui/themes"

export const TrendingView = () => {
    return (
        <Container>
            <Tabs.Root>
                <Tabs.List>
                    <Tabs.Trigger value="movie">Movie</Tabs.Trigger>
                    <Tabs.Trigger value="tv">TV</Tabs.Trigger>
                </Tabs.List>
                <Box>
                    <Tabs.Content value="movie">
                        <MovieTabs endPoint={TRENDING_MOVIE} path="/day" />
                    </Tabs.Content>
                    <Tabs.Content value="tv">
                        <MovieTabs endPoint={TRENDING_TV} path="/day" />
                    </Tabs.Content>
                </Box>
            </Tabs.Root>
        </Container>
    )
}
