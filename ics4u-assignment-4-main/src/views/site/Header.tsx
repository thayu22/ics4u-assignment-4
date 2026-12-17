import { Box, Container, Heading, Tabs } from '@radix-ui/themes'
import { useNavigate } from "react-router-dom";
import { MoviesView } from './MoviesView';
import { TelevisionView } from './TelevisionView';
import { TrendingView } from './TrendingView';

export const Header = () => {
    const navigate = useNavigate();
    return (
        <header>
            <Container size="4" my="6">
                <Box>
                    <Tabs.Root>
                        <Tabs.List>
                            <Heading>TMDB Explorer</Heading>
                            <Tabs.Trigger value="movie">Movie</Tabs.Trigger>
                            <Tabs.Trigger value="tv">TV</Tabs.Trigger>
                            <Tabs.Trigger value="trending">Trending</Tabs.Trigger>
                            <Tabs.Trigger value="genre">Genre</Tabs.Trigger>
                        </Tabs.List>
                        <Tabs.Content value="movie">
                            <MoviesView />
                        </Tabs.Content>
                        <Tabs.Content value="tv">
                            <TelevisionView />
                        </Tabs.Content>
                        <Tabs.Content value="trending">
                            <TrendingView />
                        </Tabs.Content>
                        <Tabs.Content value="genre"></Tabs.Content>
                    </Tabs.Root>
                </Box>
            </Container>
        </header>
    );
}
