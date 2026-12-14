import {useContent} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Logo from "../../components/common/Logo.jsx";
import Social from "../../components/layout/Social.jsx";

function Home(){const {home}=useContent();return <main className="home"><header className="homebar"><Logo/><Social/></header>{['construction','interior'].map((t,i)=><Link key={t} to={'/'+t} className={'panel '+(i?'pi':'pc')}><picture><source media="(max-width: 820px), (max-aspect-ratio: 1/1)" srcSet={home[t].mobile}/><img src={home[t].desktop} alt=""/></picture><div className="label"><span className="eyebrow">{home[t].label}</span><h1>{home[t].title}</h1><p>{home[t].description}</p><span className="go">{home.cta}</span></div></Link>)}<svg className="seam" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100L100 0" stroke="white" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg><Link to="/contact-us" className="homecontact">Get a quote ↗</Link></main>}
export default Home;
