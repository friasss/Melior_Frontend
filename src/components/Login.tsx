import { useState } from 'react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="relative flex min-h-screen w-full flex-col font-display overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-50">
      
      {/* Fondo */}
      <div className="absolute inset-0 z-0 h-1/2 w-full">
        <div 
          className="h-full w-full bg-cover bg-center bg-no-repeat" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-light via-background-light/80 to-transparent dark:from-background-dark dark:via-background-dark/80"></div>
      </div>

      {/* Contenido */}
      <main className="relative z-10 flex flex-grow flex-col items-center justify-end px-4 sm:justify-center">
        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900 dark:border dark:border-white/10">
          
          <div className="flex w-full flex-col items-center">

            {/* Logo */}
            <div className="mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-4xl">villa</span>
              <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-200">Melior</h1>
            </div>

            {/* Switch */}
            <div className="w-full">
              <div className="flex h-10 w-full items-center justify-center rounded-lg bg-slate-200 p-1 dark:bg-slate-800">
                <button 
                  onClick={() => setIsLogin(true)}
                  className={`flex h-full grow items-center justify-center rounded-md px-2 text-sm font-medium transition-all 
                  ${isLogin ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                >
                  Iniciar Sesión
                </button>
                <button 
                  onClick={() => setIsLogin(false)}
                  className={`flex h-full grow items-center justify-center rounded-md px-2 text-sm font-medium transition-all 
                  ${!isLogin ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                >
                  Registrarse
                </button>
              </div>
            </div>

            {/* FORMULARIOS */}
            <div className="mt-6 w-full space-y-4">

              {/* Si es registro, mostrar campos extra */}
              {!isLogin && (
                <>
                  <label className="flex flex-col">
                    <p className="pb-2 text-sm font-medium">Primer nombre</p>
                    <input className="h-12 w-full rounded-lg border border-slate-300 bg-transparent p-3" placeholder="Tu nombre" />
                  </label>

                  <label className="flex flex-col">
                    <p className="pb-2 text-sm font-medium">Primer apellido</p>
                    <input className="h-12 w-full rounded-lg border border-slate-300 bg-transparent p-3" placeholder="Tu apellido" />
                  </label>

                  <label className="flex flex-col">
                    <p className="pb-2 text-sm font-medium">Teléfono</p>
                    <input className="h-12 w-full rounded-lg border border-slate-300 bg-transparent p-3" placeholder="809-000-0000" />
                  </label>
                </>
              )}

              {/* Correo */}
              <label className="flex flex-col">
                <p className="pb-2 text-sm font-medium">Correo electrónico</p>
                <input 
                  className="h-12 w-full rounded-lg border border-slate-300 bg-transparent p-3" 
                  placeholder="tuemail@ejemplo.com" 
                />
              </label>

              {/* Contraseña */}
              <label className="flex flex-col">
                <p className="pb-2 text-sm font-medium">Contraseña</p>
                <div className="flex w-full items-stretch rounded-lg">
                  <input 
                    className="h-12 w-full rounded-l-lg border border-r-0 border-slate-300 bg-transparent p-3"
                    placeholder="••••••••" 
                    type="password"
                  />
                  <div className="flex items-center justify-center rounded-r-lg border border-l-0 border-slate-300 pr-3">
                    <span className="material-symbols-outlined cursor-pointer">visibility</span>
                  </div>
                </div>
              </label>

              {/* Confirmar contraseña solo en registro */}
              {!isLogin && (
                <label className="flex flex-col">
                  <p className="pb-2 text-sm font-medium">Confirmar contraseña</p>
                  <input 
                    className="h-12 w-full rounded-lg border border-slate-300 bg-transparent p-3"
                    placeholder="••••••••"
                    type="password"
                  />
                </label>
              )}
            </div>

            {/* Olvidaste tu contraseña */}
            {isLogin && (
              <div className="mt-2 w-full">
                <p className="text-right text-sm text-primary hover:underline cursor-pointer">
                  ¿Olvidaste tu contraseña?
                </p>
              </div>
            )}

            {/* Botón principal */}
            <button className="mt-6 h-12 w-full rounded-lg bg-primary text-base font-semibold text-white hover:bg-primary/90">
              {isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
            </button>

            {/* Separador */}
            <div className="my-6 flex w-full items-center gap-4">
              <hr className="flex-grow border-slate-200"/>
              <span className="text-sm text-slate-500">o</span>
              <hr className="flex-grow border-slate-200"/>
            </div>

            {/* Botones Sociales */}
            <div className="flex w-full flex-col gap-3 sm:flex-row">
              
              {/* Google */}
              <button className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50">
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </button>

              {/* Facebook */}
              <button className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50">
                <svg className="h-5 w-5 fill-[#1877F2]" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-1.5c-1.38 0-1.5.62-1.5 1.44V12h3l-.5 3h-2.5v6.8c4.56-1.03 8-5.06 8-9.8z"></path>
                </svg>
                Facebook
              </button>

            </div>

            {/* Términos */}
            <p className="mt-6 text-center text-xs text-slate-500">
              Al continuar, aceptas nuestros <a className="font-medium text-primary hover:underline" href="#">Términos</a> y <a className="font-medium text-primary hover:underline" href="#">Privacidad</a>.
            </p>

          </div>

        </div>
      </main>
    </div>
  );
};

export default Login;
