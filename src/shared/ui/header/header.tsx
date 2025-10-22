import React, {type ReactNode} from "react";
import styles from './header.module.css';
import {Link} from "@tanstack/react-router";
type Props = {
    renderAccountBar: () => ReactNode;
}


const Header: React.FC<Props> = ({renderAccountBar}) => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.linksBlock}>
                    <Link to="/">
                        Playlists
                    </Link>
                </div>
                <div>{renderAccountBar()}</div>
            </div>
        </header>
    );
};

export default Header;