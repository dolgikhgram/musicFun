import styles from './root-layouts.module.css'
import {Outlet} from "@tanstack/react-router";
import Header from "../../shared/ui/header/header.tsx";
import AccountBar from "../../feautures/auth/ui/account-bar.tsx";

const RootLayouts = () => {
    return (
        <>
            <Header renderAccountBar={() => <AccountBar/>} />
            <div className={styles.container}>
                <Outlet />
            </div>

        </>
    );
};

export default RootLayouts;