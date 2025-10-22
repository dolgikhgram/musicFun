import {useQuery} from "@tanstack/react-query";
import {client} from "../../../../../shared/api/client.ts";
import {playlistsKeys} from "../../../../../shared/api/key-factories/playlists-keys-factory.ts";

export const UsePlaylistQuery = (playlistId: string | null) => {
    return useQuery({
        queryKey: playlistsKeys.detail(playlistId!),
        queryFn: async ()=>{
            const response = await  client.GET('/playlists/{playlistId}',
                {
                    params: {
                        path:{playlistId: playlistId!}
                    }
                })
            return response.data!;
        },
        enabled: !!playlistId, //значит что данный квери активен  только тогда когда есть плейлист
    })

};
