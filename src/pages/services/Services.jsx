import {useCatalog} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import ServiceGrid from "./sections/ServiceGrid.jsx";


function Services(){const {services}=useCatalog();return <section className="wrap section"><h1>Our services</h1><ServiceGrid/></section>}
export default Services;
