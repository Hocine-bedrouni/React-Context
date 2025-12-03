import {createContext} from "react";


const user = {
    name : 'Bart',
    age: 12
}
const MyContext2 = createContext(user);

export {MyContext2};