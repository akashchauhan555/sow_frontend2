import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";

function Logo(){return <Link to="/" className="logo"><img src="/logo.webp" alt=""/><span>STORY OF WALLS</span></Link>}
export default Logo;
