import React, { useState } from "react";
import { EyeOff } from "lucide-react";

const Logsec1 = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-1/2 h-full px-16 py-12 flex flex-col justify-center">

      {/* Heading */}
      <div className="mb-10 text-center">
  <h1 className="text-yellow-400 text-4xl font-bold tracking-[0.2em] uppercase">
    Welcome Back!
  </h1>

  <p className="text-white/70 mt-3 text-lg">
    Don’t have a account,{" "}
    <span className="text-yellow-400 cursor-pointer">Sign up</span>
  </p>
</div>

      {/* Form */}
      <div className="space-y-8">

        {/* Username */}
        <div>
          <label className="text-white text-xl mb-3 block">
            Username
          </label>

          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full border border-yellow-400 rounded-full px-6 py-3 bg-transparent text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-yellow-300"
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-white text-xl mb-3 block">
            Password
          </label>

          <div className="flex items-center border border-yellow-400 rounded-full px-6 py-3">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full bg-transparent text-white outline-none"
            />

            <EyeOff
              size={20}
              className="text-white/60 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between text-sm">

          <div className="flex items-center gap-2 text-white/80">
            <div className="w-4 h-4 rounded-full border border-yellow-400 flex items-center justify-center">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            </div>
            Remember me
          </div>

          <span className="text-yellow-400 cursor-pointer">
            Forget password?
          </span>
        </div>

        {/* Button */}
        <button className="w-full bg-yellow-700 border border-yellow-300 rounded-full py-3 text-white text-xl font-semibold hover:bg-yellow-600 transition">
          Sign In
        </button>

      </div>
    </div>
  );
};


export default Logsec1