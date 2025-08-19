import React, { useEffect, useState } from 'react'
import './NewCollection.css'
import Item from '../Item/Item'
const NewColection = () => {

        const [new_collection,setNewCollection] = useState([]);

        useEffect(()=>{
            fetch('http://localhost:4000/newcollection')
            .then((response)=>response.json())
            .then((data)=>setNewCollection(data))

        },[])
    return (
        <div className="new-collections">
            <h1>NEW COLLECTION </h1>
            <hr />
            <div className="collections">
                {new_collection.map((item, i) => {
                    return <Item id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />

                })}
            </div>
        </div>
    )
}

export default NewColection