import ProceedingSlider from "../slider/proceedingSlider";

export default function ProceedingFeed() {
  return (
    <>
      <section id="procedimento" className="scroll-mt-15">
        <div className="row">
          <div className="container">
            <h2 className="text-brand-100 text-4xl font-bold">
              Conheça nossos Procedimentos
            </h2>
            <ProceedingSlider />
          </div>
        </div>
      </section>
    </>
  );
}
