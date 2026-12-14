import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Art from "./Art.jsx";
import Button from "./Button.jsx";

function Hero({title,sub,type='interior',tag='Story of Walls',photo=type}){return <section className="wrap grid md:grid-cols-2 gap-10 items-center py-16"><div><p className="eyebrow">{tag}</p><h1>{title}</h1><p className="lead">{sub}</p><Button/></div><Art type={type} photo={photo} eager className="w-full aspect-[4/3] object-cover"/></section>}
export default Hero;
