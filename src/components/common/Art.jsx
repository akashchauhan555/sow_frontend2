import {useCatalog} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";


function Art({type='interior',photo=type,className='',eager=false}){const {photos}=useCatalog();return <img className={'photo '+className} src={photos[photo]||photos[type]} alt={`${photo.replaceAll('-',' ')} — illustrative stock reference`} loading={eager?'eager':'lazy'} decoding={eager?'auto':'async'} onError={e=>{e.currentTarget.onerror=null;if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback='1';e.currentTarget.src=`/${type}-land.svg`}}}/>}
export default Art;
