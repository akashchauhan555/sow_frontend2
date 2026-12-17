import ConstructionLanding from "./construction/ConstructionLanding.jsx";
import {useCatalog} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import DivisionHero from "./sections/DivisionHero.jsx";
import Expertise from "./sections/Expertise.jsx";
import Process from "./sections/Process.jsx";
import Portfolio from "./sections/Portfolio.jsx";
import Planning from "./sections/Planning.jsx";
import Consultation from "./sections/Consultation.jsx";


function Division({type}){const {divisions}=useCatalog();const c=type==='construction',d=divisions[type],other=c?'interior':'construction';const keys=c?['construction','architecture','construction','exterior-scene','2d-3d-layouts','consultancy-work']:['2d-3d-layouts','modern-kitchen','interior-design','interior-work','living-room-design','interior'];if(c)return <ConstructionLanding {...{type,c,d,other,keys}}/>;return <main className={'division '+(c?'construction':'interior')}>
<DivisionHero {...{type,c,d,other,keys}}/>
<Expertise {...{type,c,d,other,keys}}/>
<Process {...{type,c,d,other,keys}}/>
<Portfolio {...{type,c,d,other,keys}}/>
<Planning {...{type,c,d,other,keys}}/>
<Consultation {...{type,c,d,other,keys}}/></main>}
export default Division;
