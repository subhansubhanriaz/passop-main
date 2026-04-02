import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {v4 as uuidv4} from 'uuid';

const Manager = () => {
  const [form, setForm] = useState({
    site: "",
    username: "",
    password: "",
  });

  const [passwordArray, setPasswordArray] = useState([]);

  useEffect(() => {
    let password = localStorage.getItem("password");
    if (password) {
      setPasswordArray(JSON.parse(password));
    }
  }, []);

  const ref = useRef();
  const passwordRef = useRef();

  const showPassword = () => {
    if (ref.current.src.includes("eyecross.png")) {
      ref.current.src = "eye.png";
      passwordRef.current.type = "text";
    } else {
      ref.current.src = "eyecross.png";
      passwordRef.current.type = "password";
    }
  };

  const handlechange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const savePassword = () => {
  if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
    const newEntry = { ...form, id: uuidv4() };
    const updated = [...passwordArray, newEntry];
    setPasswordArray(updated);
    localStorage.setItem("password", JSON.stringify(updated));
    setForm({ site: "", username: "", password: "" });
    toast('Password saved successfully', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  } else {
    toast('Each field must be more than 3 characters long', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  }
};

  const editPassword = (id) => {
    
    console.log("edit password with id", id); 
    const itemToEdit = passwordArray.find((item) => item.id === id);
    setForm({ site: itemToEdit.site, username: itemToEdit.username, password: itemToEdit.password });
    const updated = passwordArray.filter((item) => item.id !== id);
    setPasswordArray(updated);
    localStorage.setItem("password", JSON.stringify(updated));
  }

  const deletePassword = (id) => {
   console.log("delete password with id", id); 
   if(!window.confirm("Are you sure you want to delete this password?")) {
    return;
   }
    const updated = passwordArray.filter((item) => item.id !== id);
    setPasswordArray(updated);
    localStorage.setItem("password", JSON.stringify(updated));
     toast('password deleted successfully', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

  }


  const copyText = (text) => {
    toast('Copied to clipboard!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
    navigator.clipboard.writeText("text to be copied");
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      // transition="Bounce" 
      />
      {/* ✅ Full-page Background */}
      <div
        className="fixed inset-0 -z-10 w-full min-h-screen bg-green-100 
        bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),
        linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] 
        bg-[size:14px_24px]"
      >
        <div
          className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px]
          rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"
        ></div>
      </div>

      {/* ✅ Fixed height container */}
      <div className="container mx-auto my-10 mycontainer px-4 min-h-screen flex flex-col justify-start">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700">&lt;</span>
          Pass
          <span className="text-green-700">OP/&gt;</span>
        </h1>

        <p className="text-green-700 text-center mb-6">
          Your Password Manager
        </p>

        {/* ✅ Inputs */}
        <div className="flex flex-col p-4 text-black gap-5 items-center">
          <input
            value={form.site}
            onChange={handlechange}
            placeholder="Enter website name"
            className="rounded-full border border-green-500 w-full max-w-lg p-4 py-1"
            type="text"
            name="site"
          />

          <div className="flex flex-col md:flex-row w-full max-w-lg justify-between gap-5">
            <input
              value={form.username}
              onChange={handlechange}
              placeholder="Enter username"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
            />

            <div className="relative w-full">
              <input ref={passwordRef}
                value={form.password}
                onChange={handlechange}
                placeholder="Enter password"
                className="rounded-full border border-green-500 w-full p-4 py-1 pr-10"
                type="text"
                name="password"
              />
              <span
                className="absolute right-[2px] top-[2px] cursor-pointer"
                onClick={showPassword}
              >
                <img ref={ref} className="p-1" width={30} src="eye.png" alt="eye" />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="border-2 border-green-500 flex justify-center items-center bg-green-500 hover:bg-green-600 gap-2 rounded-full px-6 py-2 w-fit"
          >
            <lord-icon
              src="https://cdn.lordicon.com/gzqofmcx.json"
              trigger="hover"
            ></lord-icon>
            Save
          </button>
        </div>

        {/* ✅ Table Section with internal scroll */}
        <div className="passwords mt-8 flex-1 overflow-hidden">
          <h2 className="text-2xl font-bold text-center mb-4">Your Passwords</h2>

          {passwordArray.length === 0 && (
            <div className="text-center text-gray-600">No password found</div>
          )}

          {passwordArray.length !== 0 && (
            <div className="overflow-y-auto max-h-[300px] rounded-lg shadow-md border border-green-300">
              <table className="table-auto min-w-full mb-1">
                <thead className="bg-green-800 text-white sticky top-0">
                  <tr>
                    <th className="py-3 px-4 text-center ">Site</th>
                    <th className="py-3 px-4 text-center">Username</th>
                    <th className="py-3 px-4 text-center">Password</th>
                    <th className="py-3 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-green-100 divide-y divide-green-200">
                  {passwordArray.map((item, index) => (
                    <tr key={index}>
                      <td className="py-2 px-4 text-center">
                        <div className="items-center justify-center flex text">
                          <span>{item.site}</span>
                          <div className="lord-icon-copy size 7 cursor-poiner" onClick={() => copyText(item.site)}>
                            <lord-icon
                              style={{ width: "30px", height: "30px", paddingTop: "5px", paddingLeft: "5px" }}
                              src="https://cdn.lordicon.com/cfkiwvcc.json"
                              trigger="hover">
                            </lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className=" text-center py-2 px-4 ">
                        <div className="items-center justify-center flex text">
                          <span>{item.username}</span>
                          <div className="lord-icon-copy size 7 cursor-poiner" onClick={() => copyText(item.username)}>
                            <lord-icon
                              style={{ width: "30px", height: "30px", paddingTop: "5px", paddingLeft: "5px" }}
                              src="https://cdn.lordicon.com/cfkiwvcc.json"
                              trigger="hover">
                            </lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className=" text-center py-2 px-4">
                        <div className="items-center justify-center flex text">
                          <span>{item.password}</span>
                          <div className=" lord-icon-copy size 7 cursor-poiner" onClick={() => copyText(item.password)}>
                            <lord-icon
                              style={{ width: "30px", height: "30px", paddingTop: "5px", paddingLeft: "5px" }}
                              src="https://cdn.lordicon.com/cfkiwvcc.json"
                              trigger="hover">
                            </lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className=" text-center py-2 px-4">
                        <span className="cursor-pointer mx-1" onClick={() => editPassword(item.id)}>
                          <lord-icon
                            src="https://cdn.lordicon.com/exymduqj.json"
                            trigger="hover"
                            style={{ "width": "25px", "height": "25px" }}>
                          </lord-icon>
                        </span>
                        <span className="cursor-pointer mx-1" onClick={() => deletePassword(item.id)}>
                          <lord-icon
                            src="https://cdn.lordicon.com/jzinekkv.json"
                            trigger="hover"
                            style={{ "width": "25px", "height": "25px" }}>
                          </lord-icon>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
