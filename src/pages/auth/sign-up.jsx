export default function Register() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-200">

      <div className="bg-white p-8 rounded-xl w-100 text-center shadow">
        <h2 className="text-2xl font-bold mb-6">Registrar</h2>

        <input
          placeholder="Nome"
          className="w-full mb-4 p-2.5 border border-gray-300 rounded-lg focus:outline-none text-sm"
        />

        <input
          placeholder="Email"
          className="w-full mb-4 p-2.5 border border-gray-300 rounded-lg focus:outline-none text-sm"
        />

        <input
          placeholder="Senha"
          type="password"
          className="w-full mb-4 p-2.5 border border-gray-300 rounded-lg focus:outline-none text-sm"
        />

        <select className="w-full mb-6.5 p-2.5 border border-gray-300 rounded-lg focus:outline-none text-sm">
          <option>Selecione o cargo</option>
          <option>DESENVOLVEDOR</option>
          <option>GERENTE</option>
          <option>ESTAGIARIO</option>
        </select>

        <button className="w-full p-2.5 mb-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer">
          Cadastrar
        </button>
      </div>

    </div>
  );
}