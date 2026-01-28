import Button from "./Button"

const ButtonList = () => {
    return (
        <div className ="flex"> 
          <Button name = "All"/>
          <Button name = "Music"/>
          <Button name = "Gaming"/>
          <Button name = "Songs"/>
          <Button name = "Live"/>
          <Button name = "Podcast"/>
          <Button name = "Cricket"/>
          <Button name = "Football"/>
          <Button name = "News"/>
        </div>
    )
}
export default ButtonList