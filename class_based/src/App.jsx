import React, {useEffect, useState} from 'react'
import axios from 'axios';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useSWR from 'swr';
import {useIsOnline} from "./hooks/isOnline.jsx";
import {useDebounce} from "./hooks/useDebounce.jsx";

// function App() {
//   // const [count, setCount] = useState(0)
//     const [render,setRender] = React.useState(true)

//   setInterval(()=>{
//      setTimeout(()=>{
//          setRender(r=>!r);
//      },1000)
//   },5000)
//     return (
//         <>
//             {render? <MyComponent/> : <div></div>}
//         </>
//     )
// }
// // function MyComponenet(){
// //   const [count, setCount] = useState(0);
// //   const increment = () =>  {
// //     setCount(count+1);
// //   }
// //   return <div>
// //     <p>{count}</p>
// //     <button onClick={increment}>Increment</button>
// //   </div>
// // }
//
// // class MyComponenet extends React.Component {
// //   constructor(props) {
// //     super(props);
// //     this.state = {count: 0};
// //   }
// //     increaseCount = () => {
// //       this.setState({count: this.state.count + 1});
// //     }
// //     render() {
// //       return (
// //           <div>
// //             <p>{this.state.count}</p>
// //             <button onClick={this.increaseCount}>Increment</button>
// //           </div>
// //       )
// //     }
// //
// //
// //   }
// function MyComponent() {
//     useEffect(()=>{
//         console.log('component mounted');
//         return ()=>{
//             console.log('component unmounted');
//         }
//     },[])
//     return <div>
//         from inside my component
//     </div>
// }


//Custom hooks
//fetching the data from the browser


// function useTodos(n) {
//     const [todos, setTodos] = useState([]);
//     const [loading, setloading] = useState(true);
//
//
//     useEffect(() => {
//         const value = setInterval(() => {
//             axios.get("https://sum-server.100xdevs.com/todos")
//                 .then(res => {
//                     setTodos(res.data.todos);
//                     setloading(false);
//                 },n*10 );
//         })
//         axios.get("https://sum-server.100xdevs.com/todos")
//             .then(res => {
//                 setTodos(res.data.todos);
//                 setloading(false);
//             })
//         return () => {
//             clearInterval(value);
//         }
//
//     },[n])
//     return {todos, loading};
//
// }
//
// function App() {
//     // const [todos, setTodos] = useState([]);
//
//
//     // useEffect(() => {
//     //     axios.get("https://sum-server.100xdevs.com/todos")
//     //     .then(res => {
//     //         setTodos(res.data.todos);
//     //     })
//     // },[])
//
//     //creating custom hooks
//     const {todos, loading} = useTodos(5);
//
//     if(loading){
//         return <div>Loading.....</div>
//     }
//
//     return (
//         <>
//             {todos.map(todo=><Track todo={todo}/>)}
//         </>
//     )
// }
//
// function Track({todo}) {
//     return <div>
//            {todo.title}
//         <br/>
//         {todo.description}
//     </div>
// }

//swr React hook for data fetching

//const fetcher = {url}=>fetch(url).then(res)=>res.json

// const fetcher = async function (url){
//     const data = await axios.get(url);
//     const json = await data.json();
//     return json;
// }
// function Profile(){
//     const {data, error, isLoading} = useSWR('https://sum-server.100xdevs.com/todos', fetcher);
//     if (error) return <div>Failed to load</div>
//     if (isLoading) return <div>Loading...</div>;
//     return <div>hello you have {data.todos.length}</div>
// }
//online or offline browser functionality
// function App() {
//     const isOnline = useIsOnline();
//     if(isOnline) {
//         return "you are currently online"
//     }
//     return "you are currently offline, please connect to your wifi"
// }


// const useMousePointer = () =>{
//     const [position, setPosition] = useState({x:0,y:0})
//     const handleMouseMove =() =>{
//         setPosition({x:e.clientX, y:e.clientY});
//     }
//
//
//     useEffect(()=>{
//         window.addEventListener('mousemove', handleMouseMove);
//         return () => {
//             window.removeEventListener('mousemove', handleMouseMove);
//         }
//     },[]);
//     return position;
//
// }
//
// function App() {
//     const mousePointer = useMousePointer();
//     return (
//         <>
//             Your mouse Position is {mousePointer.x} {mousePointer.y}
//         </>
//     )
// }

//timer function in react
// function useInterval(fn , timeout){
//
//         useEffect(() => {
//             setInterval(()=>{
//                 fn()
//             },timeout);
//             return ()=>{
//                 clearTimeout(timeout);
//             }
//
//         }, [fn, timeout]);
// }
//
// function App(){
//     const [count, setCount] = useState(0);
//     useInterval(()=>{
//         setCount(count + 1);
//     },1000)
//     return (
//         <div>
//             timer is {count}
//         </div>
//
//     )
// }

//useDebounce

const SearchBar = () => {
    const [inputValue, setInputValue] = useState('');
    const debuoncedValue = useDebounce(inputValue, 500);//500 millisecond debounce delay

    //use the debounceValue in your component logic e.g. trigger a search API call via useEffect

    return (
        <>
            Debounced value is {debuoncedValue}
        <input type="text"
               value={inputValue}
               onChange={(e) => setInputValue(e.target.value)}
               placeholder="Search..."
               />
        </>
    );
};

export default SearchBar;
