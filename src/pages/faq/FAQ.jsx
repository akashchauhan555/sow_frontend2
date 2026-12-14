import {useCatalog} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";


function FAQ(){const {faq}=useCatalog();return <section className="wrap section"><h1>Frequently asked questions</h1>{faq.map(([q,a])=><details className="border-b py-5" key={q}><summary className="font-bold cursor-pointer">{q}</summary><p className="mt-3">{a}</p></details>)}</section>}
export default FAQ;
