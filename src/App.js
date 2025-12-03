import './App.css';
import Docs from "./Components/Docs";
import Tutorials from "./Components/Tutorials";
import Community from "./Components/Community";
import Menu from "./Components/Menu";
import {BrowserRouter, Route, Switch, Redirect} from "react-router-dom";
import ErrorPage from "./Components/ErrorPage";
import {Component} from "react";
import Profile from "./Components/Profile";
// import {MyContext} from "./Components/MyContext";
import MyContext from "./Components/MyContext";
import ContentData from "./Components/ContentData";
// import {MyContext2} from "./Components/MyContext2";
import Content2 from "./Components/Content2";

class App extends Component {
    constructor(props) {
        super(props);

        this.state = {
            // underConstru: {
            //     Docs: false,
            //     Tutorials: true,
            //     Community: false
            // },
            user: {
                age:8,
                name : "Lisa"
            }
        }
    }

    render() {

        console.log(MyContext);

        return (
<>

            <BrowserRouter>

                <Menu/>
                <Switch>
                    <Route exact path="/" component={Docs}/>
                    <Route path="/tutorials" component={Tutorials}  />
                    {/*<Route path="/tutorials" render={() => (*/}
                    {/*    this.state.underConstru.Tutorials ? (<Redirect to="/" />) : (<Tutorials/>)*/}
                    {/*)}/>*/}
                    <Route strict path="/community/" component={Community}/>
                    <Route path="/users/:profileId" component={Profile}/>
                    <MyContext.Provider value={this.state.user}>
                        <Route strict path="/content" component={ContentData}/>
                        {/*<Profile info={this.state.user} />*/}
                    </MyContext.Provider>
                    <Route component={ErrorPage}/>
                </Switch>
            </BrowserRouter>
            <Content2 value={this.state.user}/>
</>
        );
    }

}

export default App;
