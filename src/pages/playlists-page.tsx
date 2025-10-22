import '../App.css'
import '../app/styles/index.css'
import '../app/styles/reset.css'
import {PlayLists} from "../widgets/playlists/playlists.tsx";


function PlaylistsPage() {
  const handlePlaylistSelected = (playlistId: string) => {
    console.log('Selected playlist:', playlistId);
    // TODO: Add navigation or playlist display logic
  };

  return (
      <div style={{ padding: '0 var(--spacing-md)', maxWidth: '1400px', margin: '0 auto' }}>
          <PlayLists onPlaylistSelected={handlePlaylistSelected}/>
      </div>
  )
}



export default PlaylistsPage
