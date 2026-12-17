import { MovieTabs } from "@ics4u-assignment-04/components"
import { MOVIE_ENDPOINT, TV_ENDPOINT } from "@ics4u-assignment-04/constants"
import { Box, Container, Tabs } from "@radix-ui/themes"

export const TelevisionView = () => {
    return (
        <Container>
            <Tabs.Root>
                <Tabs.List>
                    <Tabs.Trigger value="airing_today">Airing Today</Tabs.Trigger>
                    <Tabs.Trigger value="on_the_air">On the Air</Tabs.Trigger>
                    <Tabs.Trigger value="popular">Popular</Tabs.Trigger>
                    <Tabs.Trigger value="top_rated">Top Rated</Tabs.Trigger>
                </Tabs.List>
                <Box>
                    <Tabs.Content value="airing_today">
                        <MovieTabs endPoint={TV_ENDPOINT} path="/airing_today" />
                    </Tabs.Content>
                    <Tabs.Content value="on_the_air">
                        <MovieTabs endPoint={TV_ENDPOINT} path="/on_the_air" />
                    </Tabs.Content>
                    <Tabs.Content value="popular">
                        <MovieTabs endPoint={TV_ENDPOINT} path="/popular" />
                    </Tabs.Content>
                    <Tabs.Content value="top_rated">
                        <MovieTabs endPoint={TV_ENDPOINT} path="/top_rated" />
                    </Tabs.Content>
                </Box>
            </Tabs.Root>
        </Container>
    )
}