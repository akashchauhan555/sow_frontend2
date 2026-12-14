import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";

function Button({to='/contact-us',children='Discuss your project'}){return <Link className="btn" to={to}>{children} →</Link>}
export default Button;
