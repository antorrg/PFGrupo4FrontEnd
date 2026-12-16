const getRoleLabel = (role) => {
  if (role === 2) return "Superadministrador";
  if (role === 0) return "Administrador";
  return "Usuario";
};

const UserDetailModal = ({ user, onClose }) => {
  return (
    <div className="bg-blue-500 p-6 rounded-lg shadow-md text-white">
      <div className="mb-4">
        <img
          src={user.picture}
          alt="Perfil de Usuario"
          className="w-20 h-20 rounded-full mx-auto mb-4"
        />
      </div>
      <div>
        <hr className="my-2" />
        <h1 className="text-2xl font-bold mb-2">{user.email}</h1>
        <hr className="my-2" />
        {user.given_name && <h2 className="text-lg mb-2">Nombre: {user.given_name}</h2>}
        {user.nickname && <h2 className="text-lg mb-2">Apodo: {user.nickname}</h2>}
        {user.country && <h2 className="text-lg mb-2">País: {user.country}</h2>}
        <h2 className="text-lg mb-2">Rol: {getRoleLabel(user.role)}</h2>
        <h2 className="text-lg mb-2">Estado: {user.enable ? "Habilitado" : "Deshabilitado"}</h2>
      </div>
      <div className="flex justify-center items-center">
        <button
          type="button"
          onClick={onClose}
          className="bg-white text-blue-500 px-4 py-2 mt-4 rounded-md hover:bg-blue-100"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default UserDetailModal;
