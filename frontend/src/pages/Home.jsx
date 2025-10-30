import { useEffect, useState } from "react";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import MainSection from "../Components/MainSection";
// import axios from "axios";
// import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, fetchTodos } from "../feature/todo/todoSlice";

export default function Home() {
  const [text, setText] = useState("");
  // const [todo, setTodo] = useState([]);
  // const [flag, setFlag] = useState(false)

  const dispatch = useDispatch();
  const { todos, loading } = useSelector((state) => state.todo);

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo({ title: text }));
    setText("");
  };

  //   const handleText = (e) => {
  //     setText(e.target.value);
  //   };

  //   const handleTodo = async (text) => {
  //     const data = {
  //       title: text,
  //     };
  //     try {
  //       setFlag(false);
  //       const res = await axios.post(
  //         "http://localhost:8000/todo/create",
  //         data,
  //         {}
  //       );
  //       console.log("res", res);
  //       setFlag(true);
  //       setText("");
  //       toast.success("Todo Added");
  //     } catch (error) {
  //       toast.error(error);
  //     }
  //   };

  //   const getAll = async () => {
  //     try {
  //       const res = await axios.get("http://localhost:8000/todo/getAll", {});
  //       console.log("res", res);
  //       setTodo(res.data.data);
  //     } catch (error) {
  //       toast.error(error.reponse.data.message);
  //     }
  //   };

  //   useEffect(() => {
  //     getAll();
  //   }, [flag]);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <>
      <Header />
      <div className="flex justify-center m-6 gap-2">
        <input
          type="text"
          placeholder="input title"
          className=" bg-gray-300 w-[400px] p-3"
          value={text}
          //   onChange={handleText}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="bg-green-600 p-3 text-white"
          onClick={handleAdd}
          disabled={loading}
          //   onClick={() => handleTodo(text)}
        >
          Add
        </button>
      </div>
      <div className="h-[calc(100vh-200px)] overflow-y-auto ">
        <MainSection todo={todos} />
      </div>
      <Footer />
    </>
  );
}
