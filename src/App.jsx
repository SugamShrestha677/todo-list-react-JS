import React, { useEffect, useRef, useState } from "react";
import { MdDeleteForever } from "react-icons/md";
import { FaToggleOn } from "react-icons/fa6";
import { FaToggleOff } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { toast } from "react-hot-toast";

const App = () => {
  const data = JSON.parse(localStorage.getItem("todo")) || [
    { task: "hello", completed: true },
    { task: "Good Morning", completed: false },
    { task: "Bad Morning", completed: false },
  ];

  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(data);
  const [count,setCount]=useState(0);
  const [Rtask,setRtask]=useState(0)
  const darkElement = useRef()


  const handleUpdate = (id) => {
    const copyOfTask = [...tasks];
    const oldTask = copyOfTask[id].task;
    let newTask = prompt(`Updated Task:- ${oldTask}`, oldTask);
    let newObj = {task:newTask,completed:false};
    copyOfTask.splice(id,1,newObj)
    setTasks(copyOfTask)
    // console.log(id)
  };
  const handleDelete = (id) => {
    // console.log("delete" + id)
    let copyOfTask = [...tasks];
    const deleteValue = copyOfTask.filter((item, index) => {
      return index !== id;
    });
    setTasks(deleteValue);
  };
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!input) {
      toast.error("Please Add Task...");
    } else {
      let isVerified = tasks.some((value, index) => {
        return value.task.toLowerCase() === input.toLowerCase();
      });

      if (isVerified) {
        toast.error("Task Already Added... ");
        setInput("");
      } else {
        setTasks([...tasks, { task: input, completed: false }]);
        setInput("");
      }
    }
  };

  const handleCheck =(id)=>{
    const copyOfTask = [...tasks]
    copyOfTask[id].completed = !copyOfTask[id].completed
    setTasks(copyOfTask)
  }

  const handleDarkMode =()=>{
    const bgColor = darkElement.current.style.backgroundColor
    if (bgColor == "" || bgColor == "skyblue") {
      darkElement.current.style.backgroundColor = "black"
      darkElement.current.style.color = "white"
    } else {
      darkElement.current.style.backgroundColor = "skyblue"
      darkElement.current.style.color = "black"
    }
  }

  useEffect(()=>{
    const copyOfTask = [...tasks]
    const completedTasks = copyOfTask.filter((value,index)=>{
      return value.completed
    })
    setCount(completedTasks.length)
    const remainingTask = copyOfTask.filter((value,index)=>{
      return !value.completed
    })
    setRtask(remainingTask.length)
    localStorage.setItem("todo",JSON.stringify(copyOfTask))
  },[tasks])
  return (
    <div className="max-w-[500px] flex justify-center mx-auto my-auto items-center p-[20px] bg-white rounded-md shadow-md">
      <div className="h-fit w-200 flex flex-col flex-wrap justify-center items-center pb-16 bg-sky-600" ref={darkElement}>
        <h1 className="text-3xl font-medium font-serif">To Do Application

        <FaToggleOff className="text-lg hover:cursor-pointer" onClick={handleDarkMode}/>

        </h1>
        <div className="w-[300px] text-xs flex flex-wrap justify-between p-2 rounded-sm bg-[#FFDBB6] mt-2 text-black">
          <span>Completed Task: {count}</span>
          <span>Remaining Task: {Rtask}</span>
        </div>

        <form className="mt-4 w-[300px] flex justify-center">
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
            }}
            placeholder="Enter task"
            className="border-[1px] border-black rounded-bl-sm p-1.5 mr-2 h-6 text-sm bg-white text-black"
            ref={darkElement}
          />
          <button
            type="submit"
            className="h-6 text-sm border-1 border-black px-1.5 rounded-tr-sm bg-green-800 text-white hover:cursor-pointer"
            onClick={handleAddTask}
          >
            Add Task
          </button>
        </form>
        {tasks.map((value, index) => (
          <ul key={index} className="w-[300px] mt-3 p-2 ">
            <li className="flex flex-wrap justify-between items-center rounded-lg bg-[#FFDBB6] p-2 text-black">
            <input type="checkbox"
              name="" 
              id="" 
              className="accent-orange-400 w-4 h-4"
              checked={value.completed}
              onClick={()=>{handleCheck(index)}}
            />
              <span style={{textDecoration:value.completed ? "line-through": ""}} 
               className="font-medium">{value.task}</span>
              <div className="flex gap-2">
                <FaEdit
                  className="text-green-900 cursor-pointer text-lg"
                  onClick={() => {
                    handleUpdate(index);
                  }}
                />
                <MdDeleteForever
                  className="text-red-900 cursor-pointer text-lg"
                  onClick={() => handleDelete(index)}
                />
              </div>
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
};

export default App;
