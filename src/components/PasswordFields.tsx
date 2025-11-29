import { useState } from "react";

export default function PasswordFields() {
  const [showPass1, setShowPass1] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  return (
    <div className="flex flex-col gap-4 w-full max-w-md">

      {/* CONTRASEÑA */}
      <div>
        <label className="block mb-1 font-medium">Contraseña</label>
        <div className="relative">
          <input
            type={showPass1 ? "text" : "password"}
            className="w-full border rounded-lg px-3 py-2 pr-10"
          />

          {/* Icono único */}
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
            onClick={() => setShowPass1(!showPass1)}
          >
            {showPass1 ? "🙈" : "👁️"}
          </span>
        </div>
      </div>

      {/* CONFIRMAR CONTRASEÑA */}
      <div>
        <label className="block mb-1 font-medium">Confirmar contraseña</label>
        <div className="relative">
          <input
            type={showPass2 ? "text" : "password"}
            className="w-full border rounded-lg px-3 py-2 pr-10"
          />

          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
            onClick={() => setShowPass2(!showPass2)}
          >
            {showPass2 ? "🙈" : "👁️"}
          </span>
        </div>
      </div>

    </div>
  );
}
