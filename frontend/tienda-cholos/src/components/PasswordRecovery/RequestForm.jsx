import { Mail } from "lucide-react";

const RequestForm = ({ email, onEmailChange, onSubmit, error, isSubmitting }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div>
        <label className="text-sm text-gray-700 text-left block">Correo</label>
        <div className="flex items-center border rounded px-3 py-2 mt-1 border-[#C4C4C4]">
          <Mail className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="email"
            placeholder="Introduce tu correo"
            value={email}
            onChange={onEmailChange}
            className="w-full outline-none text-sm"
          />
        </div>
        {error ? <p className="text-xs text-red-500 mt-1">{error}</p> : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gray-700 text-white py-2 rounded hover:bg-gray-800"
      >
        {isSubmitting ? "Enviando..." : "Enviar codigo"}
      </button>
    </form>
  );
};

export default RequestForm;
