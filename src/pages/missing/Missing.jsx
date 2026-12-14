import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Button from "../../components/common/Button.jsx";

function Missing(){return <section className="wrap section"><h1>Page not found</h1><Button to="/">Back home</Button></section>}
export default Missing;
