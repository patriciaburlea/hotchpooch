import { RadioButton, RadioButtonGroup } from "@/app/shared-components";
import style from "./product-filters.module.css";
import Checkbox from "@/app/shared-components/checkbox/Checkbox";
import CheckboxGroup from "@/app/shared-components/checkbox/CheckboxGroup";

const ProductFilters = () => {
  return (
    <div className={style.Filters}>
      <RadioButtonGroup defaultValue="all" title="Tip accesoriu">
        <RadioButton label="Toate accesoriile" value="all" />
        <RadioButton label="Doar Zgarzi" value="collars" />
        <RadioButton label="Doar Lese" value="leash" />
      </RadioButtonGroup>
      <CheckboxGroup label="Materialul folosit">
        <Checkbox label="Toate materialele" id="all" checked />
        <Checkbox label="Biothane" id="biothane" />
        <Checkbox label="Paracord" id="paracord" />
        <Checkbox label="Rope leash" id="rope" />
      </CheckboxGroup>
    </div>
  );
};

export default ProductFilters;
