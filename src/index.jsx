import { createRoot } from "react-dom/client"
const root=createRoot(document.getElementById('root'))
function Message() {
  
  const h1=document.createElement("h1")
  h1.textContent="Fun facts of React"
  document.getElementById('root').appendChild(h1)
return <ul >
  <li>was irst release</li>
   <li>was originally</li>
    <li>has well over</li>
     <li> powers thousands</li>
</ul>

  
  
}
root.render(
  <div className="header">
    <Message/>
  </div>
)
export default Message;
