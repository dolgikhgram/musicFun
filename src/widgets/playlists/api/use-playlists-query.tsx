import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {client} from "../../../shared/api/client.ts";
import {playlistsKeys} from "../../../shared/api/key-factories/playlists-keys-factory.ts";
import type {SchemaGetPlaylistsRequestPayload} from "../../../shared/api/schema.ts";

export const usePlaylistsQuery = (userId:string | undefined, filters: Partial<SchemaGetPlaylistsRequestPayload>) => {
    const key = userId  ? playlistsKeys.myList()  :  playlistsKeys.list(filters)
    const queryParams =  userId ? {
        userId:userId
    } : filters
    const query = useQuery({
        staleTime:Infinity,
        refetchOnMount:true,
        refetchOnWindowFocus:true,
        refetchOnReconnect:true,
        retry:0,
        // eslint-disable-next-line
        queryKey: key,
        queryFn : async ({signal})=>{
            const response = await client.GET('/playlists',{
                params:{
                    query:queryParams
                },
                signal
            })
            const data =  response.data
            return data
        },
        placeholderData: keepPreviousData
    })

    return query
}