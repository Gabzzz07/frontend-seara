import Image from "next/image";

export default function Rules({
  pdfUrl = "/regulamento.pdf",
  textoRegulamento,
}) {
  return (
    <section id="regulamento" className="w-full bg-[#231f20] px-4 py-16 sm:px-6 xl:px-16">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Cartão do Regulamento */}
        <div className="overflow-hidden rounded-3xl lg:col-span-7 xl:col-span-8">
          <div className="bg-[#FC473D] px-6 py-6 sm:px-10">
            <h2 className="text-2xl font-black uppercase tracking-wider text-white sm:text-3xl md:text-4xl">
              Regulamento
            </h2>
          </div>

          <div className="flex flex-col items-center bg-white p-6 sm:p-10">
            {/* Caixa de visualização do documento com scroll */}
            <div className="h-[460px] w-full overflow-y-auto rounded-lg border border-gray-200 bg-gray-50 p-6 text-xs leading-relaxed text-gray-800 shadow-inner sm:text-sm">
              {textoRegulamento ? (
                <div className="whitespace-pre-line font-mono">
                  {textoRegulamento}
                </div>
              ) : (
                <iframe
                  src={`${pdfUrl}#toolbar=0`}
                  title="Documento do Regulamento"
                  className="h-full w-full rounded border-0"
                />
              )}
            </div>

            {/* Ação de Transferência */}
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="mt-8 flex h-14 w-full max-w-[340px] items-center justify-center rounded-full bg-[#FC473D] text-base font-black uppercase tracking-wider text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#e63c32] active:scale-95 sm:h-16 sm:max-w-[380px] sm:text-lg"
            >
              Baixar PDF
            </a>
          </div>
        </div>

        {/* Destaque Promocional à Direita */}
        <div className="flex flex-col items-center justify-center lg:col-span-5 xl:col-span-4">
          <Image alt="Destaque VIP da Promoção" className="h-auto w-full max-w-[380px] object-contain" height={520} src="/geladas-vip.png" width={420}/>
        </div>
      </div>
    </section>
  );
}