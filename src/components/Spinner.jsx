import { BarLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
};

const Spinner = ({color = "#3498db", size = '150'}) => {
  return (
    <div>
      <BarLoader color={color} size={size} cssOverride={override} aria-label="Loading Spinner" data-testid="loader"/>
    </div>
  )
}

export default Spinner