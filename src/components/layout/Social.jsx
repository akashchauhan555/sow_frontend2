import {useContent} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
const socials=[['Instagram','https://www.instagram.com/','M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17.5 6.5h.01'],['LinkedIn','https://www.linkedin.com/','M3 3h18v18H3zM7 10v7M7 7h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4'],['Facebook','https://www.facebook.com/','M14 21v-8h3l1-4h-4V7q0-2 4-2V2q-8-1-8 5v2H7v4h3v8'],['YouTube','https://www.youtube.com/','M3 6q9-2 18 0v12q-9 2-18 0zM10 9l5 3-5 3z']];

function Social(){const {settings}=useContent();return <nav className="socials" aria-label="Social media">{socials.map(([n,url,d])=><a key={n} href={settings[n.toLowerCase()]||url} target="_blank" rel="noreferrer" aria-label={n} title={n}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg></a>)}</nav>}
export default Social;
