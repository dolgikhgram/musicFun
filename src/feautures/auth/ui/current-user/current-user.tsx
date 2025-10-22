import {Link} from "@tanstack/react-router";
import useMeQuery from "../../api/use-me-query.tsx";
import styles from './current-user.module.css';
import LogoutButton from "../logout-button.tsx";

const CurrentUser = () => {
   const query = useMeQuery();

   if(!query.data) return <span className={styles.skeleton}></span>

    return (
        <div className={styles.meInfoContainer}>
            <Link to={'/my-playlists' } activeOptions={{exact: true}} className={styles.usernameLink}>
                {query.data!.login}
            </Link>
            <LogoutButton />
        </div>
    );
};

export default CurrentUser;