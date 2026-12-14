import {useContent} from "../../cms/ContentProvider.jsx";
import React from "react";
import Button from "../../components/common/Button.jsx";
export default function Testimonials(){const {testimonials}=useContent();return <section className="wrap section"><h1>Testimonials</h1>{testimonials.some(x=>x.name&&x.quote)?testimonials.filter(x=>x.name&&x.quote).map((x,i)=><blockquote className="service" key={i}><p>{x.quote}</p><strong>{x.name}</strong></blockquote>):<p>Verified client feedback will be published here.</p>}<Button/></section>;}
