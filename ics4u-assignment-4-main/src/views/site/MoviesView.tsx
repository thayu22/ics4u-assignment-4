
import { MovieTabs } from "@ics4u-assignment-04/components"
import { MOVIE_ENDPOINT } from "@ics4u-assignment-04/constants"
import { Box, Container, Tabs } from "@radix-ui/themes"

export const MoviesView = () => {
    return (
        <Container>
            <Tabs.Root>
                <Tabs.List>
                    <Tabs.Trigger value="now">Now Playing</Tabs.Trigger>
                    <Tabs.Trigger value="popular">Popular</Tabs.Trigger>
                    <Tabs.Trigger value="top">Top Rated</Tabs.Trigger>
                    <Tabs.Trigger value="upcoming">Upcoming</Tabs.Trigger>
                </Tabs.List>
                <Box>
                    <Tabs.Content value="now">
                        <MovieTabs endPoint={MOVIE_ENDPOINT} path="/now_playing" />
                    </Tabs.Content>
                    <Tabs.Content value="popular">
                        <MovieTabs endPoint={MOVIE_ENDPOINT} path="/popular" />
                    </Tabs.Content>
                    <Tabs.Content value="top">
                        <MovieTabs endPoint={MOVIE_ENDPOINT} path="/top_rated" />
                    </Tabs.Content>
                    <Tabs.Content value="upcoming">
                        <MovieTabs endPoint={MOVIE_ENDPOINT} path="/upcoming" />
                    </Tabs.Content>
                </Box>
            </Tabs.Root>
        </Container>
    )
}
