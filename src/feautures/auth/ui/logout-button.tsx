import useLogoutMutation from "../api/use-logout-mutation.tsx";
import styles from './logout-button.module.css';

const LogoutButton = () => {
    const mutation = useLogoutMutation()
    const handleLogoutClick = () => {
        mutation.mutate()
    }
    return (
        <button onClick={handleLogoutClick} className={styles.button}>
            <span className={styles.label}>Logout</span>
        </button>
    );
};

export default LogoutButton;