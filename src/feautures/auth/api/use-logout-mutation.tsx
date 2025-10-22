import {useMutation, useQueryClient} from "@tanstack/react-query";
import {client} from "../../../shared/api/client.ts";
import {localstorageKeys} from "../../../shared/config/localstorage-keys.ts";


const useLogoutMutation = () => {
    const queryClient  =  useQueryClient()
    const mutation = useMutation({
        mutationFn: async ()=>{
            const response = await client.POST('/auth/logout',{
                body:{
                    refreshToken : localStorage.getItem(localstorageKeys.refreshToken)!
                }
            })
            return response.data
        },
        onSuccess: () => {
            localStorage.removeItem(localstorageKeys.refreshToken)
            localStorage.removeItem(localstorageKeys.accessToken)
            queryClient.resetQueries({
                queryKey:['auth','me'],
                exact:true
            })
        }
    })
    return mutation
};

export default useLogoutMutation;