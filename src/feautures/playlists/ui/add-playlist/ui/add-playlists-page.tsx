import {useForm} from "react-hook-form";
import type {
    SchemaCreatePlaylistRequestPayload
} from "../../../../../shared/api/schema.ts";
import styles from './add-playlists-page.module.css';
import {UseAddPlaylistMutation} from "../api/use-add-playlist-mutation.tsx";

const AddPlaylistsPage = () => {
    const {register, handleSubmit} = useForm<SchemaCreatePlaylistRequestPayload>()
    const {mutate, isPending} = UseAddPlaylistMutation()

    const onSubmit = (data:SchemaCreatePlaylistRequestPayload) => {
        mutate(data)
    }

    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <h2 className={styles.title}>Add New Playlist</h2>
                
                <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="title">
                        Title
                    </label>
                    <input 
                        id="title"
                        className={styles.input}
                        placeholder="Enter playlist title..."
                        {...register('title', { required: true })}
                    />
                </div>
                
                <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="description">
                        Description
                    </label>
                    <textarea 
                        id="description"
                        className={styles.textarea}
                        placeholder="Describe your playlist..."
                        {...register('description')}
                    />
                </div>
                
                <button 
                    type="submit" 
                    className={styles.submitButton}
                    disabled={isPending}
                >
                    {isPending ? 'Creating...' : 'Create Playlist'}
                </button>
            </form>
        </div>
    );
};

export default AddPlaylistsPage;

