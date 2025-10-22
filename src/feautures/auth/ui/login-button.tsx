import s from "./login-button.module.css";
import useLoginMutation, { callbackUrl } from "../api/use-login-mutation.tsx";

const LoginButton = () => {
    const mutation = useLoginMutation()

    const handleLoginClick = () => {
        window.addEventListener("message", handleOauthMessage);
        window.open(`https://musicfun.it-incubator.app/api/1.0/auth/oauth-redirect?callbackUrl=${callbackUrl}`,'apihub-oauth2','width=500,height=600');
    }

    const handleOauthMessage = (event: MessageEvent) =>{
        window.removeEventListener("message", handleOauthMessage);
        if (event.origin !== document.location.origin) {
           console.warn('origin not match')
            return
        }
        const code = event.data.code
        if (!code){
            console.warn('no code in message')
            return
        }
        mutation.mutate({code})

    }
    return (
        <div>
            <button className={s.button} onClick={handleLoginClick}>
                <span className={s.label}>Login with APIHUB</span>
            </button>
        </div>
    );
};

export default LoginButton;