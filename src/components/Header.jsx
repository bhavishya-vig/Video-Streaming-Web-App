import {useState , useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { Youtube_Search_API } from "../utils/constant";
import { cacheResults } from "../utils/searchSlice";





const Header = () => {
   
    const[SearchQuery,setSearchQuery] = useState("")
    const [Suggestions , setSuggestions] = useState([])
    const [ShowSuggestions , setShowSuggestions] = useState(false);

    const searchCache = useSelector(store =>store.search)
 

    useEffect(()=>{

      const timer = setTimeout(() => {
        if (searchCache[SearchQuery]){
           setSuggestions(searchCache[SearchQuery]);
        } else {
           getSearchSuggestion() 
        }
        }, 200);
          

      return() => {
        clearTimeout(timer);
      }

    },[SearchQuery]);
    

    const getSearchSuggestion = async() => {
          console.log("API_CALL" + SearchQuery);
        const data = await fetch(Youtube_Search_API + SearchQuery)
        const json = await data.json()
        console.log(json)
        setSuggestions(json[1]) 
        dispatch(cacheResults({
            [SearchQuery]: json[1],
        }))
       
               
    }




    const dispatch = useDispatch();
    const toggleMenuHandler = () => {
       dispatch(toggleMenu())
    }

    return(
        <div className = "grid grid-flow-col p-1 m-1 shadow-lg">

        <div className = "flex col-span-1">

          <img onClick={()=>toggleMenuHandler()} className = "h-15 my-7 cursor-pointer "  alt = "menu" src = "https://www.flowmatters.com/wp-content/uploads/2022/09/Hamburger-menu-1024x512.png"/>
          <img className = "h-28 cursor-pointer   " alt = "youtube-logo" src = "https://t3.ftcdn.net/jpg/06/34/31/96/360_F_634319630_txtgmPLEEQ8o4zaxec2WKrLWUBqdBBQn.jpg"/>
        </div>


        <div className = "col-span-10  p-10">
            <div>

            <input className = "w-1/2 border border-b-gray-500 p-2 rounded-l-full " type = "text"
             value = {SearchQuery} onChange = {(e)=>setSearchQuery(e.target.value)} 
             onFocus = {() => setShowSuggestions(true)} onBlur = {() => setShowSuggestions(false)}/>
            <button className = " border border-b-gray-500 py-2 px-5 rounded-r-full bg-gray-100">Search</button>

            </div>
            
            {ShowSuggestions && (<div className = "fixed bg-white py-2 px-5 w-1/3 shadow-lg rounded-lg border-b-gray-200">
                <ul>
                    {Suggestions.map(s =>  <li key = {s} className ="hover:bg-gray-100">{s}</li> )}
                </ul>
            </div>)}

            </div>



        <div className = "col-span-1">
          <img className = "h-15 my-8" alt = "usericon" src = "https://png.pngtree.com/png-vector/20191009/ourmid/pngtree-user-icon-png-image_1796659.jpg"/>
        </div>



        </div>
    )
}
export default Header; 