import React from 'react';

// Si deseas definir las propiedades (props) para el componente, 
// puedes hacerlo aquí. Por ahora, lo dejamos vacío.
interface HomePageProps {
  // Aquí podrías pasar datos como el nombre de usuario, 
  // la lista de propiedades, etc.
}

const HomePage: React.FC<HomePageProps> = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b border-gray-200/80 dark:border-gray-700/80 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Nota: En React, className se usa en lugar de class */}
              <span className="material-symbols-outlined text-primary text-3xl">real_estate_agent</span>
              <h1 className="text-xl font-bold leading-tight tracking-tight text-[#111418] dark:text-white">Explore Properties</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-[#111418] dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-[#111418] dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
                <span className="material-symbols-outlined">account_circle</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex-grow md:max-w-xl">
            <label className="flex flex-col min-w-40 h-12 w-full">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full shadow-sm">
                <div className="text-[#617589] dark:text-gray-400 flex border-r-0 items-center justify-center pl-4 rounded-l-lg bg-white dark:bg-gray-800">
                  <span className="material-symbols-outlined">search</span>
                </div>
                {/* Nota: En React se usa defaultValue o se controla con estado (value y onChange) */}
                <input 
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-gray-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-white dark:bg-gray-800 h-full placeholder:text-[#617589] dark:placeholder:text-gray-400 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" 
                  placeholder="Search by city, neighborhood..." 
                  defaultValue="" // Usamos defaultValue para un input sin control de estado por ahora
                />
              </div>
            </label>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 pl-4 pr-4 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700">
              <span className="material-symbols-outlined text-lg">tune</span>
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal">Filtros</p>
            </button>
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 pl-4 pr-4 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700">
              <span className="material-symbols-outlined text-lg">payments</span>
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal">Precio</p>
              <span className="material-symbols-outlined text-lg text-gray-400">arrow_drop_down</span>
            </button>
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 pl-4 pr-4 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700">
              <span className="material-symbols-outlined text-lg">pin_drop</span>
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal">Ubicación</p>
              <span className="material-symbols-outlined text-lg text-gray-400">arrow_drop_down</span>
            </button>
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {/* Card 1 */}
          <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300 @container">
            <div className="relative">
              {/* Nota: Usamos el atributo style para el background-image y reemplazamos data-alt por alt en un img si no fuera solo un div */}
              <div 
                className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                // data-alt="Modern apartment with a city view from the balcony" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA2ErEqeEKoaVTk5G6X6o_m_c6l9q9US3FzzhIMUsjYMAr6C6zDD31bJAD0GuOVH2EnpOgjlMUTOcJrtRc3aMAbHh6yFfj3mUDyHx_gAWNS8EnPZvniP5cpBQ5HODX5q3aVBmqHu16QfNR_yT1osXvqbr7ZhAgPhP-90KtUqWt3QYC89547EUGBHLtdFzPUIsAN1WeMwBsdB5_sFMBCq9w3RBvaYbbODDBOXFzJEGIpegnF6Jm3S3xpPVFF5mWxZENdMKHNsePqiuEk")'}}
                role="img" // Agregado para accesibilidad, ya que es un div con imagen de fondo
                aria-label="Modern apartment with a city view from the balcony"
              ></div>
              <div className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-2 py-1 rounded-full">Apartment</div>
            </div>
            <div className="flex w-full flex-grow flex-col justify-between gap-1 p-4">
              <div className="flex items-start justify-between">
                <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Downtown, Los Angeles</p>
                <p className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">$450,000</p>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">3 hab • 2 baños • 120 m²</p>
              <div className="mt-3">
                <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-medium leading-normal hover:bg-primary/90 transition-colors">
                  <span className="truncate">View Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300 @container">
            <div className="relative">
              <div 
                className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCufdSHNHW0pRUZixzxWL2O3Ae5rLQ45EMEzuHd0BOM1dBV8n2T-5mvt4ne_2Jrlv_NR1M-HCosNY5Yi6RHWkhH-OLKgMb558g1Q5dTTQLNi4k9Q-6lALXviN6aRNddI3NxzavhH3-wbIahwl5AHI-ehHlvaFI9KTnfcP84YkzGpI4uIUNnJlqzd3xESFU7ovs9ElXjZ_nyTxNC5YsNLnRArSFhG9HdPRptTnZoAyNh8QGeD6Vy48xSqVdkJCQsNGTgh08Z5yUwpiQA")'}}
                role="img"
                aria-label="Luxurious villa with a swimming pool and garden"
              ></div>
              <div className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-2 py-1 rounded-full">Villa</div>
            </div>
            <div className="flex w-full flex-grow flex-col justify-between gap-1 p-4">
              <div className="flex items-start justify-between">
                <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Beverly Hills, California</p>
                <p className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">$1,200,000</p>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">5 hab • 4 baños • 350 m²</p>
              <div className="mt-3">
                <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-medium leading-normal hover:bg-primary/90 transition-colors">
                  <span className="truncate">View Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300 @container">
            <div className="relative">
              <div 
                className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBj2K78wFRIWSd5jguYLlXeTlZqNYvNvhHsDO6O4RA6HiBioCH1rNZOjGwMFrHIachemQ1v38pfzFub26ZAH6sDXenQJ8I-lsZKsy28Ta2egu3HLLMPFd7Igjjg1m3TO6LARsFKEydDW0X74_z8ywFVCDc-gAH6UGndESJHPXRZr7G8i-yDcFLnFG1OWLHUWBt0bPzCWtd7uLch8olprMjt-YAQ-JEmeq4BBOz42Xez_JQ0ntZH4KRGEtE2A8qoNFQ_Qs1JKlSWnmVC")'}}
                role="img"
                aria-label="Cozy suburban house with a green lawn"
              ></div>
              <div className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-2 py-1 rounded-full">House</div>
            </div>
            <div className="flex w-full flex-grow flex-col justify-between gap-1 p-4">
              <div className="flex items-start justify-between">
                <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Pasadena, California</p>
                <p className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">$850,000</p>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">4 hab • 3 baños • 220 m²</p>
              <div className="mt-3">
                <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-medium leading-normal hover:bg-primary/90 transition-colors">
                  <span className="truncate">View Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300 @container">
            <div className="relative">
              <div 
                className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA-Wh__cfIIGqxVJmGaAE8Z1E5tpYbfz5sxYyZBXq670mPoAoWrWy5s6hMj9ZGQAfEjhr5ny-le-e8mvo4CcRtE_qJ4T-glrvHlCDK9l5v5GL_UYW77MQxPErf4365rLhJJdIxJdl1VDRPXx4ZbDUryHEv3b48C3Bx1dFh9bjWjFOz_ZZ43YJ2tLAhdefwy1KyGh4rPdfqDGnn_GQ1nhY1j_w2DzIbvW8Jl_XFmMumFM9UQfLIyz-Vtk7o83K_remwRdPB-OW9vYsqm")'}}
                role="img"
                aria-label="Penthouse apartment with large windows and skyline view"
              ></div>
              <div className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-2 py-1 rounded-full">Penthouse</div>
            </div>
            <div className="flex w-full flex-grow flex-col justify-between gap-1 p-4">
              <div className="flex items-start justify-between">
                <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Midtown, New York</p>
                <p className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">$2,500,000</p>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">3 hab • 3 baños • 280 m²</p>
              <div className="mt-3">
                <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-medium leading-normal hover:bg-primary/90 transition-colors">
                  <span className="truncate">View Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300 @container">
            <div className="relative">
              <div 
                className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA5_FtNquR8pDF0Leo8JM6UU428GA7XDSy7KNoelw5LVdgSwAazq6eNt6QOmk9UQc8ntu2cMo08pWHY8T2zotXPpVneAHTYc8d7zv9WkraAYaxTOlMkQ2PYW8kczyjPuGA31PshjavenAxrAYb_zhCCdLRxOrMAaJGkeo7Ki85KXeuhJZCVuFwjM6SGb3f-jHlqKQ18a0EzNjD753bD-2VOIYHDnM4gmxLdjpWKA_79Pqy-gku13w-xmNms3m7Vdm_Ay_VGrYL3Sinu")'}}
                role="img"
                aria-label="Charming townhouse with brick facade in a city"
              ></div>
              <div className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-2 py-1 rounded-full">Townhouse</div>
            </div>
            <div className="flex w-full flex-grow flex-col justify-between gap-1 p-4">
              <div className="flex items-start justify-between">
                <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Brooklyn, New York</p>
                <p className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">$980,000</p>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">4 hab • 2 baños • 180 m²</p>
              <div className="mt-3">
                <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-medium leading-normal hover:bg-primary/90 transition-colors">
                  <span className="truncate">View Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 6 */}
          <div className="flex flex-col overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300 @container">
            <div className="relative">
              <div 
                className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCR3M3ZWgZknJSCksx32XbO_bp4-khZrUrlSKSWLrCOJFxkXX4lEPzQ0MY58OJwM09N19jGDL4OWriA51B9ePotY0E26ekqx243-rXii06_AsIU24228HPOftbeG3uXhYKXa3e3a8EfinEC7VUraQu__WyVq-6dTFC8RN__es9MHXiOduUla0uBk-dN7Mn_XkuwncV0sXht-4Y0TPLEKaxkuSnx87ddfOKxwBibtB2ljQZDsQfLDtppN-AaIOGgN_8bJy0FmSbOU_vC")'}}
                role="img"
                aria-label="Modern loft apartment with open space and high ceilings"
              ></div>
              <div className="absolute top-3 left-3 bg-black/50 text-white text-xs font-semibold px-2 py-1 rounded-full">Loft</div>
            </div>
            <div className="flex w-full flex-grow flex-col justify-between gap-1 p-4">
              <div className="flex items-start justify-between">
                <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">Santa Monica, California</p>
                <p className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">$730,000</p>
              </div>
              <p className="text-[#617589] dark:text-gray-400 text-sm font-normal leading-normal">2 hab • 2 baños • 150 m²</p>
              <div className="mt-3">
                <button className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-medium leading-normal hover:bg-primary/90 transition-colors">
                  <span className="truncate">View Details</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;