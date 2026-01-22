import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="flex min-h-screen">
      <div className="flex-1 flex flex-col justify-center items-center bg-white px-8">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8">
            
          <img src="/Link.png" alt="Bloglify" className="flex items-center gap-2 h-[28px] mt-[48px] ml-[32px]" />
              
          </div>
          <div className="mb-8">
            <Link to={"/"}>
              {" "}
              <button className="rounded-md cursor-pointer px-4 py-3">
                <span>Back to Home</span>
              </button>
            </Link>
          </div>
          <form className="bg-white border-gray-200 border-2 rounded-xl px-8 py-8 space-y-6 max-w-[448px]">
            <div className="mb-[24px]">
              <h2 className="text-[30px] font-bold mb-2">Welcome Back</h2>
              <span className="font-normal text-4 text-gray-500 ">
                Enter your credentials to access your account
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="name@example.com"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none  focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                placeholder="********"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none  focus:ring-purple-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-3 font-medium rounded-md hover:bg-blue-700/90 transition"
            >
              Login
            </button>
            <p className="text-center text-[14px] text-gray-500">
              Don’t have an account?{" "}
              <a href="#" className="text-blue-700">
                Sign up
              </a>
            </p>
          </form>
        </div>
      </div>
      <div className="flex-1 flex-col bg-purple-50 flex justify-center items-center">
        <img
          src="/loginPic.png"
          alt="Illustration"
          className="max-w-lg rounded-xl"
        />
        <div className="justify-center flex flex-col text-center">
          <h3 className="font-bold text-[30px]">Start Your Journey</h3>
          <span className="font-[18px] text-gray-400">
            Join thousands of creators sharing their stories on Blogify
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
