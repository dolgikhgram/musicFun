import  {useEffect} from 'react';

const OauthCallbackPage = () => {
    useEffect(() => {
        const url = new URL(window.location.href);
        const code = url.searchParams.get('code');
        if (code && window.opener){
            window.opener.postMessage({code},window.location.origin)
        }
        window.close()
    }, []);
    return (
        <div>
            <h2>Oauth2 Callback page</h2>
        </div>
    );
};

export default OauthCallbackPage;