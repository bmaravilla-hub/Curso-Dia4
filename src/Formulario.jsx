import React from "react";
import { FaUser, FaEnvelope, FaLock, FaPhone, FaBirthdayCake, FaHome, FaGlobe } from "react-icons/fa";

export default function Formulario() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pastelPink via-pastelPurple to-pastelBlue p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-pastelPurple mb-8 text-center">
        Registro de Usuario
        </h1>

        <form className="space-y-6">
          {/* Nombre */}
          <div>
            <label className="block text-gray-600 mb-2">Nombre completo</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaUser className="text-pastelPurple mr-3" />
              <input
                type="text"
                placeholder="Ingresa tu nombre"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Correo */}
          <div>
            <label className="block text-gray-600 mb-2">Correo electrónico</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaEnvelope className="text-pastelPurple mr-3" />
              <input
                type="email"
                placeholder="correo@ejemplo.com"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-gray-600 mb-2">Teléfono</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaPhone className="text-pastelPurple mr-3" />
              <input
                type="tel"
                placeholder="+503 7000 0000"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Fecha de nacimiento */}
          <div>
            <label className="block text-gray-600 mb-2">Fecha de nacimiento</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaBirthdayCake className="text-pastelPurple mr-3" />
              <input
                type="date"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Dirección */}
          <div>
            <label className="block text-gray-600 mb-2">Dirección</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaHome className="text-pastelPurple mr-3" />
              <input
                type="text"
                placeholder="Calle, ciudad, país"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Género */}
          <div>
            <label className="block text-gray-600 mb-2">Género</label>
            <select className="w-full border border-pastelPurple rounded-lg p-3 bg-pastelPink/20 text-gray-700 outline-none">
              <option value="">Selecciona una opción</option>
              <option value="femenino">Femenino</option>
              <option value="masculino">Masculino</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          {/* País */}
          <div>
            <label className="block text-gray-600 mb-2">País</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaGlobe className="text-pastelPurple mr-3" />
              <input
                type="text"
                placeholder="El Salvador"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Contraseña */}
          <div>
            <label className="block text-gray-600 mb-2">Contraseña</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaLock className="text-pastelPurple mr-3" />
              <input
                type="password"
                placeholder="********"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Confirmar Contraseña */}
          <div>
            <label className="block text-gray-600 mb-2">Confirmar contraseña</label>
            <div className="flex items-center border border-pastelPurple rounded-lg p-3 bg-pastelPink/20">
              <FaLock className="text-pastelPurple mr-3" />
              <input
                type="password"
                placeholder="********"
                className="w-full outline-none bg-transparent text-gray-700"
              />
            </div>
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="w-full bg-pastelPurple text-white py-3 rounded-lg font-semibold hover:bg-pastelPink transition-all duration-300 shadow-md"
          >Registrarme</button>
        </form>
      </div>
    </div>
  );
}
