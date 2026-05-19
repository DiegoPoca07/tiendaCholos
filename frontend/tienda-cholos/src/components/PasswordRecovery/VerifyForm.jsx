import { KeyRound, Mail, Clipboard } from "lucide-react";

const VerifyForm = ({ email, token, onTokenChange, onSubmit, onPasteCode, error, info, isSubmitting }) => {
  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div>
        <label className="text-sm text-gray-700 text-left block">Correo</label>
        <div className="flex items-center border rounded px-3 py-2 mt-1 border-[#C4C4C4] bg-gray-50">
          <Mail className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="email"
            value={email}
            readOnly
            className="w-full outline-none text-sm bg-transparent"
          />
        </div>
      </div>

      <div>
        <label className="text-sm text-gray-700 text-left block">Codigo</label>
        <div className="flex items-center border rounded px-3 py-2 mt-1 border-[#C4C4C4]">
          <KeyRound className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Introduce el codigo"
            value={token}
            onChange={onTokenChange}
            className="w-full outline-none text-sm"
            inputMode="numeric"
            maxLength={6}
          />
          <button
            type="button"
            onClick={onPasteCode}
            className="ml-2 text-xs text-gray-500 hover:text-black"
            disabled={isSubmitting}
          >
            <span className="flex items-center gap-1">
              <Clipboard className="w-3 h-3" />
              Pegar
            </span>
          </button>
        </div>
        {error ? <p className="text-xs text-red-500 mt-1">{error}</p> : null}
        {info ? <p className="text-xs text-gray-500 mt-1">{info}</p> : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gray-700 text-white py-2 rounded hover:bg-gray-800"
      >
        {isSubmitting ? "Verificando..." : "Verificar codigo"}
      </button>
    </form>
  );
};

export default VerifyForm;
