import { ImageGrid, Loading } from "@ics4u-assignment-04/components";
import { MOVIE_ENDPOINT } from "@ics4u-assignment-04/constants"
import { useTmdb } from "@ics4u-assignment-04/hooks"
import type { ImageCell, ListsResponse } from "@ics4u-assignment-04/types";
import { getImageUrl } from "@ics4u-assignment-04/utils";
import { Box, Container, Flex, Section, Text } from "@radix-ui/themes"

type MovieType = {
    endPoint: string,
    path: string,
}

export const MovieTabs = ({ path, endPoint }: MovieType) => {
    const { data } = useTmdb<ListsResponse>(`${endPoint}${path}`, { page: 1 });
    console.log(data?.results);
    const gridData = (data?.results ?? []).map<ImageCell>((d) => ({
        id: d.id,
        imageUrl: getImageUrl(d.poster_path),
        primaryText: d.original_title,
    }));

    if (!data) {
        return (<Loading />);
    }
    return (
        <Container size="4">
            <Section size="1">
                <Flex>
                    <ImageGrid images={gridData} />
                </Flex>
            </Section>
        </Container>
    )
}
