
import { AUTH_CONFIG } from "../data/auth.data";

export function AuthBrandPanel() {
  return (
    <section className="flex min-h-screen flex-col justify-between bg-[#F5F7F3] px-8 py-8 lg:px-12">
      <div className="flex items-center gap-4">
        <img
          src={AUTH_CONFIG.logo}
          alt="Logo UTSS"
          className="h-16 w-16 object-contain"
        />

        <div className="flex flex-col">
          <span className="text-lg font-bold text-[#202A25]">
            Des Réunions et Événements Conçus par des Experts
          </span>
          <span className="text-lg font-semibold text-[#303A75]">
  {AUTH_CONFIG.organization}
</span>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1100px] flex-1 flex-col items-center justify-center py-12">

  <h1 className="text-center text-3xl font-bold text-[#202A25]">
    {AUTH_CONFIG.title}
  </h1>

  <p className="mt-2 text-center text-lg font-semibold text-[#667085]">
    {AUTH_CONFIG.subtitle}
  </p>

  <img
    src={AUTH_CONFIG.illustration}
    alt="Programmes de développement"
    className="mt-8 h-[500px] w-full max-w-[1100px] object-contain"
  />

</div>

    </section>
  );
}
