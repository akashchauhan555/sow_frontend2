import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Button from "../../../components/common/Button.jsx";

function Consultation({type,c,d,other,keys}){return <section className="wrap section grid md:grid-cols-2 gap-10"><div><p className="eyebrow">05 / Get started</p><h2>{d.contactTitle}</h2><p className="lead">{d.contactText}</p><Button to={'/contact-us?service='+type}/></div><div><h3>Common questions</h3>{(c?[['What should I prepare?','Plot dimensions, location and any available drawings.'],['Can I discuss renovation?','Share the existing layout and proposed changes for a scope review.']]:[['Can I discuss only one room?','Share the room dimensions and requirements for a scope review.'],['How do I choose materials?','Discuss samples, maintenance needs and budget with the studio.']]).map(([q,a])=><details key={q} className="border-b py-4"><summary className="font-bold cursor-pointer">{q}</summary><p className="mt-3">{a}</p></details>)}</div></section>}
export default Consultation;
