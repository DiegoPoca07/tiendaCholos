import { Lock } from "lucide-react";

const NewPasswordForm = ({ password, confirmPassword, onPasswordChange, onConfirmChange, onSubmit, error, isSubmitting }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div>
        <label className="text-sm text-gray-700 text-left block">Nueva contrasena</label>
        <div className="flex items-center border rounded px-3 py-2 mt-1 border-[#C4C4C4]">
          <Lock className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={onPasswordChange}
            className="w-full outline-none text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-700 text-left block">Confirmar contrasena</label>
        <div className="flex items-center border rounded px-3 py-2 mt-1 border-[#C4C4C4]">
          <Lock className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="password"
            placeholder="********"
            value={confirmPassword}
            onChange={onConfirmChange}
            className="w-full outline-none text-sm"
          />
        </div>
      </div>

      {error ? <p className="text-xs text-red-500">{error}</p> : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gray-700 text-white py-2 rounded hover:bg-gray-800"
      >
        {isSubmitting ? "Guardando..." : "Cambiar contrasena"}
      </button>
    </form>
  );
};

export default NewPasswordForm;
