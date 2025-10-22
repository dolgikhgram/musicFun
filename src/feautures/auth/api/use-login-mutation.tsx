import {useMutation, useQueryClient} from "@tanstack/react-query";
import {client} from "../../../shared/api/client.ts";
import {localstorageKeys} from "../../../shared/config/localstorage-keys.ts";

export const callbackUrl = 'http://localhost:5173/oauth/callback'

const useLoginMutation = () => {
    const queryClient  =  useQueryClient()
    const mutation = useMutation({
        mutationKey:["login"],
        mutationFn: async ({code}: {code:string})=>{
            const response = await client.POST('/auth/login',{
                body:{
                    code : code,
                    redirectUri: callbackUrl,
                    accessTokenTTL: "1d",
                    rememberMe: true
                }
            })
            if (response.error){
                throw new  Error(response.error.message)
            }
            return response.data
        },
        onSuccess: (data) => {
            localStorage.setItem(localstorageKeys.refreshToken, data.refreshToken)
            localStorage.setItem(localstorageKeys.accessToken, data.accessToken)
            queryClient.invalidateQueries({
                queryKey:['auth','me']
            })
        }
    })
    return mutation
};

export default useLoginMutation;