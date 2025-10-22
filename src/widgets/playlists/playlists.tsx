import styles from "./playlists-page.module.css";
import {Pagination} from "../../shared/ui/pagination/pagination.tsx";
import React, {useState} from "react";
import DeletePlaylist from "../../feautures/playlists/ui/delete-playlist/ui/delete-playlist.tsx";
import {usePlaylistsQuery} from "./api/use-playlists-query.tsx";

type Props = {
    userId?: string,
    onPlaylistSelected: (playlistId: string) => void,
    isSearchActive?: boolean,
}

export const PlayLists: React.FC<Props> = ({userId,onPlaylistSelected,isSearchActive=false}) => {
    const [pageNumber, setPageNumber] = useState(1);
    const [search, setSearch] = useState("");

    const handlePlaylistClick = (playlistId:string) => {
        onPlaylistSelected(playlistId)
    }

    const query = usePlaylistsQuery(userId, {pageNumber, search})

    if(query.status === 'pending') return (
        <div className={styles.loaderWrap}>
            <div className={styles.spinner}></div>
        </div>
    )
    if(query.isError) return (
        <div className={styles.errorWrap}>
            <div className={styles.errorCard}>
                <div className={styles.errorTitle}>Не удалось загрузить плейлисты</div>
                <div className={styles.errorMessage}>{String((query.error as unknown as { message?: string }).message ?? 'Неизвестная ошибка')}</div>
                <div className={styles.errorActions}>
                    <button className={styles.retryButton} onClick={() => query.refetch()}>Повторить</button>
                </div>
            </div>
        </div>
    )
    return (
        <>
            {!isSearchActive && <div className={styles.controlsSticky}>
                <div className={styles.controlsRow}>
                <input className={styles.searchInput} value={search} onChange={e => setSearch(e.currentTarget.value)}
                       placeholder={'search...'}/>
                </div>
            </div>}

            <div className={styles.list}>
                {query.fetchStatus === 'fetching' ? '⌛' : ''}

                {query.data?.data.map((track)=>{
                    const coverUrl = track.attributes.images.main?.[0]?.url
                    return (
                        <div key={track.id} className={styles.item} onClick={()=>handlePlaylistClick(track.id)}>
                            <DeletePlaylist playlistId={track.id}/>
                                             {coverUrl ? (
                                <img className={styles.cover} src={coverUrl} alt={track.attributes.title} />
                            ) : null}
                            <div className={styles.info}>
                                <div className={styles.title}>{track.attributes.title}</div>
                                <div className={styles.meta}>{track.attributes.user.name} • ❤ {track.attributes.likesCount}</div>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className={styles.paginationWrapper}>
                <div className={styles.paginationContainer}>
                    <Pagination 
                        current={pageNumber}
                        pagesCount={query.data?.meta.pagesCount ?? 1}
                        changePageNumber={setPageNumber}
                        isFetching={query.isFetching}/>
                </div>
            </div>
        </>
    )
}
