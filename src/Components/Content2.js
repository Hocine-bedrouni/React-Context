import React from 'react';
import {MyContext2} from "./MyContext2";


const Content2 = (props) =>  {



    return (
        <MyContext2.Consumer>
            {
                (data) => {
                    // const {age, name} = data;
                    console.log(`data:  ${data.name}  ${data.age}`);
                    return (
                        <div className="Contant data Component">
                            {<h1>name :{data.name} </h1>}
                            <h1>age : {data.age}</h1>
                        </div>
                    )
                }
            }

        </MyContext2.Consumer>
    );

}

export default Content2;