// import { Link } from "react-router-dom";

// export default function Welcome() {
//   return (
//     <div className="flex flex-col justify-end h-full p-6">
//     <div className="relative w-full flex justify-center items-center mb-8">
//   {/* Half Circle Background */}
//   <div className="absolute top-0 w-64 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-b-full"></div>

//   {/* Step Circles */}
//   <div className="relative flex gap-6 z-10">
//     <div className="relative flex flex-col items-center mt-6">
//   {/* Top main circle */}
//   <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600 text-white font-bold shadow-md z-10">
//     1
//   </div>

//   {/* Arc (semi circle line) */}
//   <div className="relative w-40 h-20 border-t-4 border-purple-400 rounded-t-full mt-[-10px] flex justify-around items-start">
//     {/* Circles under arc */}
//     <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-purple-600 font-semibold shadow">
//       2
//     </div>
//     <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-purple-600 font-semibold shadow">
//       3
//     </div>
//     <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-purple-600 font-semibold shadow">
//       4
//     </div>
//   </div>
// </div>
// </div>



//   <h1 className="text-xl font-bold mb-2">Welcome to PopX</h1>
//   <p className="text-gray-500 mb-6">
//     Lorem ipsum dolor sit amet, consectetur adipiscing elit,
//   </p>
//   <Link
//     to="/register"
//     className="bg-gradient-to-r from-purple-600 to-purple-700 text-white w-full py-3 rounded-md mb-3 text-center font-medium hover:shadow-lg transition"
//   >
//     Create Account
//   </Link>
//   <Link
//     to="/login"
//     className="bg-purple-100 text-purple-600 w-full py-3 rounded-md text-center font-medium hover:bg-purple-200 transition"
//   >
//     Already Registered? Login
//   </Link>
// </div>
//   );
// }




import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="flex flex-col justify-between min-h-screen p-6 bg-white">
      
      <div className="relative w-full flex justify-center items-center mt-10">
        <div className="absolute top-0 w-64 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-b-full"></div>

        <div className="relative flex gap-6 z-10">
          <div className="relative flex flex-col items-center mt-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600 text-white font-bold shadow-md z-10">
              1
            </div>

            <div className="relative w-40 h-20 border-t-4 border-purple-400 rounded-t-full mt-[-10px] flex justify-around items-start">
              {[2, 3, 4].map((step) => (
                <div
                  key={step}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-purple-600 font-semibold shadow"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <h1 className="text-xl font-bold mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <Link
          to="/register"
          className="bg-gradient-to-r from-purple-600 to-purple-700 text-white w-full py-3 rounded-md mb-3 text-center font-medium hover:shadow-lg transition"
        >
          Create Account
        </Link>

        <Link
          to="/login"
          className="bg-purple-100 text-purple-600 w-full py-3 rounded-md text-center font-medium hover:bg-purple-200 transition"
        >
          Already Registered? Login
        </Link>
      </div>
    </div>
  );
}
