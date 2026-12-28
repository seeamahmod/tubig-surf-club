import { CurrencyToggle, PlanTable } from "../components/PlanTable";
import { SectionHead } from "../components/ui";

export const Pricing = () => (
  <section data-section="09" className="section-y">
    <div className="wrap flex flex-col gap-10 lg:gap-14">
      <SectionHead label="(06) Pricing" title={"Simple island prices.\nNo surprise fees."}>
        <CurrencyToggle />
      </SectionHead>
      <PlanTable />
    </div>
  </section>
);
