import React from 'react';
// import {MyContext} from "./myContext";
import MyContext from "./MyContext";

const ContentData = (props) =>  {



        return (
            <MyContext.Consumer>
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

            </MyContext.Consumer>
        );

}

export default ContentData;