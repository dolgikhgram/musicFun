import '../App.css'
import '../app/styles/reset.css'
import {PlayLists} from "../widgets/playlists/playlists.tsx";
import useMeQuery from "../feautures/auth/api/use-me-query.tsx";
import {Loader} from "../components/loader.tsx";
import {Navigate} from "@tanstack/react-router";
import AddPlaylistsPage from "../feautures/playlists/ui/add-playlist/ui/add-playlists-page.tsx";
import EditPlaylistsPage from "../feautures/playlists/ui/edit-playlist/ui/edit-playlists-page.tsx";
import {useState} from "react";

function MyPlaylistsPage() {
    const {data,isPending} = useMeQuery()
    const [editingPlaylistId, setEditingPlaylistId] = useState<string>('')
    if(isPending) return <Loader/>
    if(!data){
        return  <Navigate to={"/"}/>
    }
    return (
        <div style={{ padding: '0 var(--spacing-md)', maxWidth: '1400px', margin: '0 auto' }}>
            <AddPlaylistsPage/>
            <div style={{ marginTop: 'var(--spacing-2xl)' }}>
                <PlayLists isSearchActive={true} userId={data.userId} onPlaylistSelected={setEditingPlaylistId}/>
            </div>
            <EditPlaylistsPage key={editingPlaylistId} playlistId={editingPlaylistId}/>
        </div>
    )
}



export default MyPlaylistsPage
