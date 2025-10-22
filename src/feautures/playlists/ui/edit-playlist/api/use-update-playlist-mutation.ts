import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {SchemaUpdatePlaylistRequestPayload} from "../../../../../shared/api/schema.ts";
import {client} from "../../../../../shared/api/client.ts";
import {playlistsKeys} from "../../../../../shared/api/key-factories/playlists-keys-factory.ts";

type MutationArguments = SchemaUpdatePlaylistRequestPayload &  {playlistId:string}

export const UseUpdatePlaylistMutation = (playlistId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: [...playlistsKeys.detail(playlistId)],
        mutationFn: async (data: MutationArguments) => {
            const {playlistId, ...rest} = data
            const response = await client.PUT(`/playlists/{playlistId}`, {
                params: {
                    path: {
                        playlistId: playlistId!
                    }
                },
                body: {
                    title: rest.title,
                    description: rest.description,
                    tagIds: rest.tagIds || []
                }
            })
            return response.data
        },
        onSuccess: async () => {
            await queryClient.refetchQueries({
                queryKey: playlistsKeys.detail(playlistId)
            })
            await queryClient.invalidateQueries({
                queryKey: playlistsKeys.lists()
            })
        }
    })
}
