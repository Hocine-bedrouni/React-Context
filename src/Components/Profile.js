import React, {Component} from 'react';
import axios from "axios";
import MyContext from "./MyContext";

class Profile extends Component {

    // state = {
    //     id: null
    // }

    state = {
        data : {}
    }


    componentDidMount() {
        console.log(this.props.match.params);
        const dataId = this.props.match.params.profileId;

        let payload = {
            "id": 1,
            "name": "Leanne Graham",
            "username": "Bret",
            "email": "Sincere@april.biz",
            "address": {
                "street": "Kulas Light",
                "suite": "Apt. 556",
                "city": "Gwenborough",
                "zipcode": "92998-3874",
                "geo": {
                    "lat": "-37.3159",
                    "lng": "81.1496"
                }
            },
            "phone": "1-770-736-8031 x56442",
            "website": "hildegard.org",
            "company": {
                "name": "Romaguera-Crona",
                "catchPhrase": "Multi-layered client-server neural-net",
                "bs": "harness real-time e-markets"
            }
        };

        axios({
            method: "get",
            url: "https://jsonplaceholder.typicode.com/users",
            // data: payload
        }).then((resp) => {
            //Do something with your data
           console.log(resp.data[dataId]);
           console.log(resp.data);
           this.setState({
               data: resp.data[dataId]
               // data: {
               //     name: resp.data[dataId].name,
               //     email: resp.data[dataId].email,
               // address: {
               //     street: resp.data.address.street
               // }
           // }

           }, console.log(this.state.data)
           )
        });
    }


    //     this.setState({
    //         id: data
    //     })
    // }

    render() {
        const {email, name, id} = this.state.data;

        // let value = this.context;
        // console.log(value);

        return (
            <div className="container mt-3">
                <h1>Profile</h1>
                <ul className="list-group list-group-item">
                    <li className="list-group-item"><strong> ID : </strong>{this.state.data.id}</li>
                    <li className="list-group-item"><strong> name : </strong>{this.state.data.name}</li>
                    <li className="list-group-item"><strong> mail : </strong>{this.state.data.email}</li>
                    <li className="list-group-item"><strong> ID : </strong>{id}</li>
                    <li className="list-group-item"><strong> name : </strong>{name}</li>
                    <li className="list-group-item"><strong> mail : </strong>{email}</li>
                </ul>
            </div>
        );
    }
}

// Profile.contextType = MyContext;
// console.log(Profile.contextType);
export default Profile;