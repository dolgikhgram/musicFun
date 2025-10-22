import {useMutation, useQueryClient} from "@tanstack/react-query";
import {client} from "../../../../../shared/api/client.ts";
import type {SchemaGetPlaylistsOutput} from "../../../../../shared/api/schema.ts";
import {playlistsKeys} from "../../../../../shared/api/key-factories/playlists-keys-factory.ts";


export const  useDeleteMutation  = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (playlistId: string) => {
            const response = await client.DELETE('/playlists/{playlistId}',{
                params:{path:{playlistId}}
            })
            return response.data
        },
        onSuccess:(_data,playlistId) => {
            queryClient.setQueriesData({queryKey: playlistsKeys.lists()},(oldData : SchemaGetPlaylistsOutput)=>{
                return {
                    ...oldData,
                    data: oldData.data.filter(p=>p.id!==playlistId)
                }
            })
            queryClient.removeQueries({queryKey: playlistsKeys.detail(playlistId), exact: true})
        }
    })
}