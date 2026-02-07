import React, {Component} from "react";

class State extends Component{


    constructor(){

        super();

this.state={

    Message:"Hello Nikita",
    Content:"Hello Paras"
}

    }

    render()
    {

        return(
<div>
<h1>{this.state.Message}</h1>
<h1>{this.state.Content}</h1>

</div>


        );
    }
}

export default State;