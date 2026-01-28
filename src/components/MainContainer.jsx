import ButtonList from "./ButtonList"
import VideoContainer from "./VideoContainer"

const MainContainer = ()=> {
    return ( 
        <div className = "flex py-2 flex-wrap"> 
          <ButtonList/>
          <VideoContainer/>
        </div>
    )
}
export default MainContainer