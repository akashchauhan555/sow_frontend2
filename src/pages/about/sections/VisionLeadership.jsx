import {useContent} from "../../../cms/ContentProvider.jsx";
import React from "react";
export default function VisionLeadership(){const {about}=useContent();return <section className="wrap section"><h2>Our vision</h2><p className="lead">{about.vision}</p><h2>Leadership</h2><div className="grid sm:grid-cols-3 gap-6">{about.leadership.map(([n,r])=><div className="service" key={n}><h3>{n}</h3><p>{r}</p></div>)}</div></section>;}
