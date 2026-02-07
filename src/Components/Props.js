import React, {Component} from "react";

class Props extends Component{


    constructor(props){

        super(props)

this.state={

    Message:"Hello Nikita",
   
}

    }

    render()
    {

        return (<Content a={this.state.Message}/>




)



       
    }
}

class Content extends Component{

render()

{

    return(

<div>

    <h1>{this.props.a}</h1>
</div>

    )
}

}
export default Props;