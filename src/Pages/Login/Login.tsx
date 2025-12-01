import logo from "../../assets/logo.png";
import { useState } from "react";
import { login, signup } from "../../firebase";
import netflix_spinner from "../../assets/netflix_spinner.gif";
import background_banner from "../../assets/background_banner.jpg";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validationSchema = Yup.object({
    name:
      signState === "Sign Up"
        ? Yup.string().required("Name is required")
        : Yup.string(),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      if (signState === "Sign Up") {
        await signup(values.name, values.email, values.password);
      } else {
        await login(values.email, values.password);
      }
      setLoading(false);
    },
  });

  const toggleSignState = (state: string) => {
    setSignState(state);
    formik.resetForm();
  };

  return loading ? (
    <div className="w-full h-screen flex items-center justify-center">
      <img src={netflix_spinner} alt="" className="w-[60px]" />
    </div>
  ) : (
    <div
      className="h-screen px-[8%] py-5 bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(#0000007e, #0000007e), url(${background_banner})`,
      }}
    >
      <img src={logo} alt="" className="w-[150px]" />
      <div className="w-full max-w-[450px] bg-black/75 rounded p-[60px] mx-auto">
        <h1 className="text-[32px] font-medium mb-7">{signState}</h1>
        <form onSubmit={formik.handleSubmit}>
          {signState === "Sign Up" && (
            <div className="mb-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                className="w-full h-[50px] bg-[#333] text-white border-0 outline-0 rounded px-5 py-4 text-base font-medium placeholder-gray-400"
              />
              {formik.touched.name && formik.errors.name ? (
                <div className="text-red-500 text-sm mt-1">
                  {formik.errors.name}
                </div>
              ) : null}
            </div>
          )}

          <div className="mb-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="w-full h-[50px] bg-[#333] text-white border-0 outline-0 rounded px-5 py-4 text-base font-medium placeholder-gray-400"
            />
            {formik.touched.email && formik.errors.email ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </div>
            ) : null}
          </div>

          <div className="mb-4 relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className="w-full h-[50px] bg-[#333] text-white border-0 outline-0 rounded px-5 py-4 text-base font-medium placeholder-gray-400 pr-12"
            />
            <div
              className="absolute right-4 top-3.5 cursor-pointer text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </div>
            {formik.touched.password && formik.errors.password ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            className="w-full border-0 outline-0 p-4 bg-[#e50914] text-white rounded font-medium text-base mt-5 cursor-pointer hover:bg-[#c11119] transition-colors"
          >
            {signState}
          </button>

          <div className="flex items-center justify-between text-[#b3b3b3] text-[13px] mt-4">
            <div className="flex items-center gap-[5px]">
              <input
                type="checkbox"
                className="w-[18px] h-[18px] cursor-pointer"
              />
              <label htmlFor="">Remember me</label>
            </div>
            <p className="cursor-pointer hover:underline">Need help?</p>
          </div>
        </form>
        <div className="mt-10 text-[#737373]">
          {signState === "Sign In" ? (
            <p>
              New to NetFlix?{" "}
              <span
                onClick={() => toggleSignState("Sign Up")}
                className="ml-1.5 text-white font-medium cursor-pointer hover:underline"
              >
                Sign Up Now
              </span>
            </p>
          ) : (
            <p>
              Already have account?{" "}
              <span
                onClick={() => toggleSignState("Sign In")}
                className="ml-1.5 text-white font-medium cursor-pointer hover:underline"
              >
                Sign In Now
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
