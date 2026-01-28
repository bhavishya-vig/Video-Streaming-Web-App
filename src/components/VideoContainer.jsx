import { useEffect , useState} from "react"
import { Youtube_Videos_API } from "../utils/constant"
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {
    
    const [Videos,setVideos] = useState([]);

    useEffect(()=>{
         getVideos()
    },[])

    
    const getVideos = async () => {
        const data = await fetch(Youtube_Videos_API);
        const json = await data.json();
        console.log(json.items);
        setVideos(json.items )
    } 
    return (
        <div className = "flex flex-wrap "> 
            {Videos.map(video => <Link key ={video.id} to ={ "/watch?v=" + video.id}> <VideoCard  info = {video} /></Link>)}
        
        </div>
    )
}
export default VideoContainer