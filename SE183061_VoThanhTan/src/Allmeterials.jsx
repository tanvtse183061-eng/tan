import { useEffect, useState } from "react"
import api from "./api";
import {useNavigate} from "react-router-dom"
import Navbar from "./Navbar";
export default function Allmeterials(){
    const[material, setMaterial] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
      api
        .get("/")
        .then((response) => setMaterial(response.data))
        .catch((error) => console.error("Error", error));
    }, []);
  const gotopage = (id) => {
    navigate(`/materialsdetail${id}`);
  };
     return(
             
          <>
          <Navbar />
          <div className="home">
            {material.map((lesson)=>
             <div key={lesson.id} className="id" >
              <img src={lesson.materialImage} />
               
    
             </div>
    
            )}
          </div>
          </>
        )
}