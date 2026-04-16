export default function Login() {

  return (
    <div className="flex justify-center items-center h-screen bg-gray-200 ">
      <div className="bg-white p-8 rounded-xl w-100 h-76 text-center shadow">
        <h2 className="text-2xl font-bold mb-6">Bem-vindo!</h2>
        <input placeholder="Email" className="w-full border border-gray-200 rounded-lg bg-zinc-50 mb-5 p-2 focus:outline-none text-sm" />
        <input placeholder="Senha" type="password" className="w-full border border-gray-200 rounded-lg bg-zinc-50 mb-6 p-2 focus:outline-none text-sm" />
        <button className="w-full p-2 bg-blue-600 hover:bg-blue-700 transition rounded-md text-white cursor-pointer">Login</button>
      </div>
    </div>
  );
}