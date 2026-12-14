import {useContent} from "../../cms/ContentProvider.jsx";
import VisionLeadership from "./sections/VisionLeadership.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Hero from "../../components/common/Hero.jsx";

function About(){const {about}=useContent();return <><Hero title={about.title} sub={about.description}/><VisionLeadership/></>}
export default About;
