import './App.css'
import {VideoPlayer } from "react-datocms";

function App() {
  const videoData = {
    playbackId: '79d7pfjOyexR7WZFYlOm7bkm7AjtVDHF'
  }

  const muxDataEnvKey = 'ik2dub46dm7b8g05ltucf9f4j';

  return (
    <>
      <h1>Dato Video Player Test</h1>
      <VideoPlayer data={videoData} envKey={muxDataEnvKey} disableTracking={false} preload="auto"/>

    </>
  )
}

export default App
