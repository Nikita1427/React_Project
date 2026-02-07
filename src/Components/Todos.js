import React, { useState } from 'react'


const Todos=()=>{

    const[initial, setInitial] =useState();
    const[data, setData]=useState([]);

    const getInput=(event)=>{
        setInitial(event.target.value);
        console.log(event.target.value);
    }

    const getData= () =>{
        let store=[...data, initial]
        console.log(store);
        setData(store);
        setInitial("");
    }

    const deleteItem= (index)=>{

        console.log(index);
        let filterData=data.filter((item, id)=>{

           return id!=index

        })
        setData(filterData)
        

       
    }
    return(

     //<div>Todos</div>
     <div className='Container'>
     <div className='inputTask'>

     <input type='text' placeholder='Enter your text' value={initial} onChange={getInput}></input>
     <button on onClick={getData}>Add</button>

     </div>

     <div>
        
    {data.map((curlValue, index)=>{
        return(

            <div className='taskData'>
               
             <p>{curlValue}</p>
         <i id='deleteicon' onClick={()=>deleteItem(index)} class="fa fa-trash-o"></i>
          
                </div>
        )


    }
        
    )


    }
        


     </div>

     </div>

    )
}

export default Todos

