import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
      <header className="bg-blue-600 text-white shadow p-8 flex justify-between items-center">
        <h1 className="text-xl font-bold">Sistema RH</h1>
        <span className="text-white">Bem-vindo, João</span>
      </header>

      {/* CONTEÚDO */}
      <div className="min-h-screen flex items-center justify-center"  >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CARD FÉRIAS */}
          <div onClick={() => navigate('/ferias')} className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition cursor-pointer min-h-[500px] w-full min-w-[440px]">
            <h3 className="text-lg font-bold mb-2">Férias</h3>
            <p className="text-gray-600">Solicitar e visualizar férias</p>
            <img
              src="/assets/ferias.png"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* CARD PAGAMENTO */}
          <div
            onClick={() => navigate('/pagamento')}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
          >
            <h3 className="text-lg font-bold mb-2">Pagamento</h3>
            <p className="text-gray-600">Ver folha salarial</p>
          </div>

          {/* CARD PONTO */}
          <div
            onClick={() => navigate('/ponto')}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
          >
            <h3 className="text-lg font-bold mb-2">Ponto</h3>
            <p className="text-gray-600">Registrar horário</p>
          </div>

        </div>
      </div>
    </div>
  );
}