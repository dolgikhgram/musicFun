import React from "react";
import {useDeleteMutation} from "../api/use-delete-mutation.tsx";
import styles from './delete-playlist.module.css';

type Props = {
    playlistId: string;
}


const DeletePlaylist: React.FC<Props> = ({playlistId}) => {
    const {mutate, isPending} = useDeleteMutation()
    const handleDeleteClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        mutate(playlistId)
    }
    return (
        <button 
            className={styles.deleteButton} 
            onClick={handleDeleteClick}
            disabled={isPending}
        >
            Удалить
        </button>
    );
};

export default DeletePlaylist;