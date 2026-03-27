import React,{Component} from "react";
import './App.css'

class HttpRequest extends Component{
    constructor(props) {

        super(props);
        this.state = {
            posts: [],
        }
    }
    componentDidMount(){
        this.fetchPosts()
    }
    fetchPosts = async () => {
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            if(!response.ok){
                throw new Error(`Помилка HTTP: ${response.status}`);
            }
            const data = await response.json();
            this.setState({posts: data})
        }
        catch(err){
            console.log("err", err);
        }

    }
    render(){
        return (
            <div>
                <h1>HTTP REQUEST</h1>
                <ul>
                    {this.state.posts.map((post) => (
                        <li key={post.id}>
                            <p>{post.title}</p>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
}

export default HttpRequest
