import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("email is", email);
    console.log("password is", password);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className=" flex  justify-center border-2 rounded-xl border-emerald-600 h-80 w-80">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col items-center justify-center gap-7"
        >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            className="text-white outline-none bg-transparent border-2  border-emerald-600 text-xl py-3 px-5 rounded-full placeholder:text-gray-400 "
            type="email"
            placeholder="Enter your E-mail.."
          />
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            required
            className="text-white outline-none bg-transparent border-2  border-emerald-600 text-xl py-3 px-5 rounded-full mt-3 placeholder:text-gray-400"
            type="password"
            placeholder="Enter your password..."
          />
          <button className=" text-white border-none outline-none bg-emerald-600 text-xl py-3 px-5 rounded-md ">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
