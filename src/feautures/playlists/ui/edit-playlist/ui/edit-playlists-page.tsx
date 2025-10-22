import {useForm} from "react-hook-form";
import type {SchemaUpdatePlaylistRequestPayload} from "../../../../../shared/api/schema.ts";
import styles from './edit-playlists-page.module.css';
import React, {useEffect} from "react";
import {Loader} from "../../../../../components/loader.tsx";
import {UsePlaylistQuery} from "../api/use-playlist-query.tsx";
import {UseUpdatePlaylistMutation} from "../api/use-update-playlist-mutation.ts";

type Props = {
    playlistId: string | null,
}

const EditPlaylistsPage: React.FC<Props> = ({playlistId}) => {
    const {register, handleSubmit, reset} = useForm<SchemaUpdatePlaylistRequestPayload>()
    const {data, isPending,isError} = UsePlaylistQuery(playlistId)
    
    useEffect(() => {
        if (data) {
            reset({
                title: data.data.attributes.title,
                description: data.data.attributes.description || '',
                tagIds: []
            })
        }
    },[data, reset])
    const {mutate} = UseUpdatePlaylistMutation(playlistId!)
    const onSubmit = (formData:SchemaUpdatePlaylistRequestPayload) => {
        mutate({
            title: formData.title,
            description: formData.description,
            tagIds: [],
            playlistId: playlistId!
        })
    }
    if(!playlistId) return <></>
    if(isPending) return  <Loader/>
    if(isError) return <p>Error!!!</p>

    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <h2 className={styles.title}>Edit Playlist</h2>
                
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
                    {isPending ? 'Saving...' : 'Save'}
                </button>
            </form>
        </div>
    );
};

export default EditPlaylistsPage;

