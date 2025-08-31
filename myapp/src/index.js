import ReactDOM from "react-dom/client"
import name from "./data.js"
import {num}  from "./data.js"
import "./style.css"

const root=ReactDOM.createRoot(document.getElementById("root"))

root.render(<h1>{name}{num}</h1>)